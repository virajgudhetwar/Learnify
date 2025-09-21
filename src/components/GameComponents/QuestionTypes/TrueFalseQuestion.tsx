import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Check, X } from "lucide-react";
import { TrueFalseQuestion as TrueFalseQuestionType } from "@/types/questionTypes";

interface TrueFalseQuestionProps {
  question: TrueFalseQuestionType;
  onAnswer: (isCorrect: boolean) => void;
}

const TrueFalseQuestion: React.FC<TrueFalseQuestionProps> = ({
  question,
  onAnswer,
}) => {
  const [selectedOption, setSelectedOption] = useState<boolean | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [wasAnswerCorrect, setWasAnswerCorrect] = useState<boolean | null>(null);

  // Reset selection when question changes
  useEffect(() => {
    setSelectedOption(null);
    setHasSubmitted(false);
    setWasAnswerCorrect(null);
  }, [question]);

  const handleSubmit = () => {
    if (selectedOption === null || hasSubmitted) return;

    const isCorrect = selectedOption === question.correctAnswer;
    setWasAnswerCorrect(isCorrect);
    setHasSubmitted(true);

    setTimeout(() => {
      onAnswer(isCorrect);
      // Don't reset here - let the useEffect handle it when question changes
    }, 1500);
  };
  
  return (
    <Card className="w-full max-w-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">
          <span className="mr-2 rounded bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
            True/False
          </span>
          {question.text}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <RadioGroup
          value={selectedOption !== null ? selectedOption.toString() : undefined}
          onValueChange={(value) => {
            if (!hasSubmitted) {
              setSelectedOption(value === "true");
            }
          }}
          className="space-y-4"
        >
          {["true", "false"].map((option) => {
            const boolOption = option === "true";
            const isSelected = selectedOption === boolOption;
            const isCorrectAnswer = question.correctAnswer === boolOption;

            let className =
              "p-4 border rounded-md flex items-center justify-between";

            if (hasSubmitted) {
              if (isCorrectAnswer) {
                className +=
                  " border-green-500 bg-green-50 text-green-700";
              } else if (isSelected) {
                className +=
                  " border-red-500 bg-red-50 text-red-700";
              } else {
                className += " border-gray-200 opacity-50";
              }
            } else if (isSelected) {
              className += " border-primary bg-primary/10";
            } else {
              className +=
                " border-gray-200 hover:border-primary/50 hover:bg-primary/5";
            }

            return (
              <div key={option} className={className}>
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    value={option}
                    id={`option-${option}`}
                    disabled={hasSubmitted}
                  />
                  <label
                    htmlFor={`option-${option}`}
                    className="cursor-pointer font-medium"
                  >
                    {option === "true" ? "True" : "False"}
                  </label>
                </div>

                {hasSubmitted && isCorrectAnswer && (
                  <Check className="h-5 w-5 text-green-500" />
                )}
                {hasSubmitted && isSelected && !isCorrectAnswer && (
                  <X className="h-5 w-5 text-red-500" />
                )}
              </div>
            );
          })}
        </RadioGroup>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleSubmit}
          disabled={selectedOption === null || hasSubmitted}
          className="w-full"
        >
          {hasSubmitted
            ? wasAnswerCorrect
              ? "Correct!"
              : "Incorrect!"
            : "Submit Answer"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TrueFalseQuestion;