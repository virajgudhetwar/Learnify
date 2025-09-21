import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LivesIndicator from "@/components/GameComponents/LivesIndicator";
import ProgressBar from "@/components/GameComponents/ProgressBar";
import ScoreDisplay from "@/components/GameComponents/ScoreDisplay";
import QuestionCard from "@/components/GameComponents/QuestionCard";
import GameOverModal from "@/components/GameComponents/GameOverModal";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";
import { Question, GameConfig } from "@/types/questionTypes";

const Game = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Destructure all needed data from location.state with proper validation
  const {
    gameConfig,
    questions: allQuestionsRaw,
    topic: topic,
  } = location.state || {};

  const [currentWave, setCurrentWave] = useState(1);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [lives, setLives] = useState(gameConfig?.lives || 3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  // Data validation and initialization
  useEffect(() => {
    if (!gameConfig || !allQuestionsRaw) {
      toast({
        title: "Missing game data",
        description: "Please setup the game first",
        variant: "destructive",
      });
      navigate("/game-setup");
      return;
    }

    // Debug logs to verify incoming data
    console.log("Game Config:", gameConfig);
    console.log("Raw Questions:", allQuestionsRaw);
    console.log("Game Topic:", topic);

    // Get unique selected question types from all waves
    const selectedQuestionTypes = Array.from(
      new Set(gameConfig.selectedWaves.flatMap((wave) => wave.questionTypes))
    );

    // Map frontend question types to backend JSON keys
    const questionTypeMap: Record<string, string> = {
      "fill-blank": "fillInTheBlanks",
      matching: "matchThePairs",
      "true-false": "trueFalse",
      order: "sequence",
      "multiple-choice": "mcq",
    };

    // Transform questions based on selected types
    const transformQuestions = (data: any): Question[] => {
      const transformed: Question[] = [];
      let idCounter = 0;

      const generateId = () => `q-${idCounter++}`;

      selectedQuestionTypes.forEach((frontendType) => {
        // Add type assertion here to fix the index type error
        const backendKey =
          questionTypeMap[frontendType as keyof typeof questionTypeMap];
        if (!backendKey || !data[backendKey]) return;

        data[backendKey].forEach((item: any) => {
          const id = generateId();
          const difficulty = item.difficulty || "easy";

          switch (frontendType) {
            case "fill-blank":
              transformed.push({
                id,
                type: "fill-blank",
                text: item.sentence || "Fill in the blanks",
                blanks: item.blanks || [],
                correctAnswers: Array.isArray(item.answer)
                  ? item.answer
                  : [item.answer],
                difficulty,
              });
              break;

            case "matching":
              transformed.push({
                id,
                type: "matching",
                text: item.title || "Match the pairs",
                pairs:
                  item.pairs?.map((pair: any) => ({
                    left: pair.left || "",
                    right: pair.right || "",
                  })) || [],
                difficulty,
              });
              break;

            case "true-false":
              // Handle both string and boolean answers
              let correctAnswer: boolean;
              if (typeof item.answer === "string") {
                correctAnswer = item.answer.toLowerCase() === "true";
              } else {
                correctAnswer = Boolean(item.answer);
              }

              transformed.push({
                id,
                type: "true-false",
                text: item.statement || "True or False?",
                correctAnswer,
                difficulty,
              });
              break;

            case "order":
              transformed.push({
                id,
                type: "order",
                text: item.title || "Arrange in correct order",
                options: item.options || [],
                correctOrder: item.correctOrder || [],
                difficulty,
              });
              break;

            case "multiple-choice":
              transformed.push({
                id,
                type: "multiple-choice",
                text: item.question || "Select the correct answer",
                options: item.options || [],
                correctAnswer: item.answer,
                difficulty,
              });
              break;
          }
        });
      });

      return transformed;
    };

    const allQuestions = transformQuestions(allQuestionsRaw);
    const waveSize = Math.ceil(allQuestions.length / gameConfig.waves);
    const start = (currentWave - 1) * waveSize;
    const end = start + waveSize;

    setQuestions(allQuestions.slice(start, end));
    setLives(gameConfig.lives);

    toast({
      title: "Game Started",
      description: `Wave ${currentWave} of ${gameConfig.waves} - Get ready!`,
    });
  }, [gameConfig, allQuestionsRaw, currentWave, navigate, toast, topic]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      const streakBonus = streak >= 2 ? streak : 0;
      const difficultyBonus = getCurrentQuestionDifficultyBonus();
      const points = 10 + streakBonus * 5 + difficultyBonus;

      setScore((prev) => prev + points);
      setStreak((prev) => prev + 1);
      setCorrectAnswers((prev) => prev + 1);

      toast({
        title: "Correct!",
        description: `+${points} points${
          streakBonus > 0 ? ` (streak x${streakBonus})` : ""
        }${
          difficultyBonus > 0 ? ` (difficulty bonus ${difficultyBonus})` : ""
        }`,
        variant: "default",
      });
    } else {
      const newLives = lives - 1;
      setLives(newLives);
      setStreak(0);

      toast({
        title: "Incorrect!",
        description: "You lost a life.",
        variant: "destructive",
      });

      if (newLives <= 0) {
        setGameOver(true);
        return;
      }
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else if (currentWave < gameConfig!.waves) {
      setCurrentWave((prev) => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      setGameOver(true);
    }
  };

  const getCurrentQuestionDifficultyBonus = () => {
    const currentQuestion = questions[currentQuestionIndex];
    switch (currentQuestion?.difficulty) {
      case "medium":
        return 5;
      case "hard":
        return 10;
      default:
        return 0;
    }
  };

  const saveGameResult = async (
    topic: string,
    score: number,
    totalQuestions: number
  ) => {
    try {
      console.log("Saving game result...");
      console.log("Topic:", topic);
      console.log("Score:", score);
      console.log("Total Questions:", totalQuestions);

      
      const token = localStorage.getItem("jwtToken"); // Make sure this matches your actual key
      if (!token) {
        console.error("No JWT token found");
        return;
      }
  
      // Create the request body with proper number types
      const requestBody = {
        topic: topic,
        score: score, // This is fine as integer
        totalQuestions: totalQuestions
      };
  
      console.log("Request body:", JSON.stringify(requestBody, null, 2));
  
      const response = await fetch(
        `http://localhost:8080/api/users/game-result`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );
  
      if (!response.ok) {
        const errorData = await response.json();
        console.error("Backend error response:", errorData);
        throw new Error(`Failed to save game result: ${errorData.message || response.statusText}`);
      }
  
      return await response.json();
    } catch (error) {
      console.error("Error saving game result:", error);
      throw error; // Re-throw the error so it can be handled by the caller
    }
  };

  useEffect(() => {
    if (gameOver) {
      const accuracy = (correctAnswers / questions.length) * 100;
      saveGameResult(topic, score, questions.length);
    }
  }, [gameOver, correctAnswers, questions.length, score, topic]);

  const handleRestart = () => {
    if (gameConfig && allQuestionsRaw) {
      const selectedQuestionTypes = Array.from(
        new Set(gameConfig.selectedWaves.flatMap((wave) => wave.questionTypes))
      );

      const questionTypeMap: Record<string, string> = {
        "fill-blank": "fillInTheBlanks",
        matching: "matchThePairs",
        "true-false": "trueFalse",
        order: "sequence",
        "multiple-choice": "mcq",
      };

      const transformQuestions = (data: any): Question[] => {
        const transformed: Question[] = [];
        let idCounter = 0;

        const generateId = () => `q-${idCounter++}`;

        selectedQuestionTypes.forEach((frontendType) => {
          // Add type assertion here to fix the index type error
          const backendKey =
            questionTypeMap[frontendType as keyof typeof questionTypeMap];
          if (!backendKey || !data[backendKey]) return;
          data[backendKey].forEach((item: any) => {
            const id = generateId();
            const difficulty = item.difficulty || "easy";

            switch (frontendType) {
              case "fill-blank":
                transformed.push({
                  id,
                  type: "fill-blank",
                  text: item.sentence || "Fill in the blanks",
                  blanks: item.blanks || [],
                  correctAnswers: Array.isArray(item.answer)
                    ? item.answer
                    : [item.answer],
                  difficulty,
                });
                break;

              case "matching":
                transformed.push({
                  id,
                  type: "matching",
                  text: item.title || "Match the pairs",
                  pairs:
                    item.pairs?.map((pair: any) => ({
                      left: pair.left || "",
                      right: pair.right || "",
                    })) || [],
                  difficulty,
                });
                break;

              case "true-false":
                let correctAnswer: boolean;
                if (typeof item.answer === "string") {
                  correctAnswer = item.answer.toLowerCase() === "true";
                } else {
                  correctAnswer = Boolean(item.answer);
                }

                transformed.push({
                  id,
                  type: "true-false",
                  text: item.statement || "True or False?",
                  correctAnswer,
                  difficulty,
                });
                break;

              case "order":
                transformed.push({
                  id,
                  type: "order",
                  text: item.title || "Arrange in correct order",
                  options: item.options || [],
                  correctOrder: item.correctOrder || [],
                  difficulty,
                });
                break;

              case "multiple-choice":
                transformed.push({
                  id,
                  type: "multiple-choice",
                  text: item.question || "Select the correct answer",
                  options: item.options || [],
                  correctAnswer: item.answer,
                  difficulty,
                });
                break;
            }
          });
        });

        return transformed;
      };

      const allQuestions = transformQuestions(allQuestionsRaw);
      const waveSize = Math.ceil(allQuestions.length / gameConfig.waves);
      setQuestions(allQuestions.slice(0, waveSize));
      setCurrentWave(1);
      setCurrentQuestionIndex(0);
      setLives(gameConfig.lives);
      setScore(0);
      setStreak(0);
      setGameOver(false);
      setCorrectAnswers(0);
    } else {
      navigate("/game-setup");
    }
  };

  const handleHome = () => {
    navigate("/");
  };

  if (!gameConfig || !allQuestionsRaw || questions.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <div className="text-xl font-semibold">Loading game...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col bg-gradient-to-b from-primary/10 to-background py-8">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <h1 className="mb-2 text-2xl font-bold">
              Wave {currentWave} of {gameConfig.waves}
            </h1>
            <p className="text-muted-foreground">Topic: {topic}</p>
          </div>

          <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <LivesIndicator lives={lives} maxLives={gameConfig.lives} />
            <ScoreDisplay score={score} streak={streak} />
          </div>

          <div className="mb-8">
            <ProgressBar
              current={currentQuestionIndex + 1}
              total={questions.length}
            />
          </div>

          <div className="flex justify-center">
            {questions.length > 0 &&
              currentQuestionIndex < questions.length && (
                <QuestionCard
                  question={questions[currentQuestionIndex]}
                  onAnswer={handleAnswer}
                />
              )}
          </div>
        </div>
      </main>

      {gameOver && (
        <GameOverModal
          score={score}
          totalQuestions={questions.length}
          onRestart={handleRestart}
          onHome={handleHome}
          correctAnswers={correctAnswers}
          topic={topic}
        />
      )}
    </div>
  );
};

export default Game;
