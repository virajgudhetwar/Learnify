import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { FillBlankQuestion as FillBlankQuestionType } from '@/types/questionTypes';

interface FillBlankQuestionProps {
  question: FillBlankQuestionType;
  onAnswer: (isCorrect: boolean) => void;
}

const FillBlankQuestion: React.FC<FillBlankQuestionProps> = ({ question, onAnswer }) => {
  // Process correct answers - ensure it's always an array
  const correctAnswers = Array.isArray(question.correctAnswers) 
    ? question.correctAnswers 
    : [question.correctAnswers || ''];

  // Count blanks in the question text
  const blankCount = (question.text.match(/____/g) || []).length;
  
  // Initialize answers state with empty strings for each blank
  const [answers, setAnswers] = useState<string[]>(
    Array(blankCount).fill('')
  );
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleAnswerChange = (index: number, value: string) => {
    if (hasSubmitted) return;
    
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  // Flexible answer comparison
  const isAnswerCorrect = (userAnswer: string, correctAnswer: string): boolean => {
    if (!userAnswer || !correctAnswer) return false;
    
    // Normalize both answers
    const normalizedUser = userAnswer.trim().toLowerCase();
    const normalizedCorrect = correctAnswer.trim().toLowerCase();
    
    return normalizedUser === normalizedCorrect;
  };

  const handleSubmit = () => {
    if (hasSubmitted) return;
    
    // Check if all answers are filled
    if (answers.some(answer => answer.trim() === '')) {
      return;
    }

    // Validate all answers
    const allCorrect = answers.every((answer, index) => 
      isAnswerCorrect(answer, correctAnswers[index] || '')
    );

    setHasSubmitted(true);
    
    setTimeout(() => {
      onAnswer(allCorrect);
      setAnswers(Array(blankCount).fill(''));
      setHasSubmitted(false);
    }, 1500);
  };

  // Split the question text by blanks and render with input fields
  const renderQuestionWithInputs = () => {
    const parts = question.text.split('____');
    
    return (
      <div className="space-y-6">
        {/* Display the question with blanks */}
        <div className="text-lg leading-relaxed">
          {parts.map((part, index) => (
            <React.Fragment key={index}>
              <span>{part}</span>
              {index < parts.length - 1 && (
                <span className="inline-block min-w-[100px] border-b-2 border-gray-400 mx-2"></span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Input fields for answers */}
        <div className="space-y-4">
          {answers.map((answer, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-sm font-medium">Blank {index + 1}:</span>
              <Input
                value={answer}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                disabled={hasSubmitted}
                className={`flex-1 ${
                  hasSubmitted
                    ? isAnswerCorrect(answer, correctAnswers[index] || '')
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                    : ''
                }`}
              />
              {hasSubmitted && (
                !isAnswerCorrect(answer, correctAnswers[index] || '') && (
                  <span className="text-sm text-green-600">
                    Correct: {correctAnswers[index]}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Card className="w-full max-w-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">
          <span className="mr-2 rounded bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
            Fill in the Blanks
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {renderQuestionWithInputs()}
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleSubmit}
          disabled={hasSubmitted || answers.some(a => a.trim() === '')}
          className="w-full"
        >
          {hasSubmitted
            ? answers.every((a, i) => isAnswerCorrect(a, correctAnswers[i] || ''))
              ? 'Correct!'
              : 'Incorrect!'
            : 'Submit Answer'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FillBlankQuestion;