
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { MultipleChoiceQuestion as MCQType } from '@/types/questionTypes';

interface MultipleChoiceQuestionProps {
  question: MCQType;
  onAnswer: (isCorrect: boolean) => void;
}

const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  
  const handleOptionClick = (option: string) => {
    if (hasSubmitted) return;
    setSelectedOption(option);
  };
  
  const handleSubmit = () => {
    if (!selectedOption || hasSubmitted) return;
    
    const isCorrect = selectedOption === question.correctAnswer;
    setHasSubmitted(true);
    
    // Delay to show the result before moving to next question
    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedOption(null);
      setHasSubmitted(false);
    }, 1500);
  };
  
  const getOptionClasses = (option: string) => {
    if (!hasSubmitted) {
      return `p-4 border rounded-md cursor-pointer transition-all ${
        selectedOption === option
          ? 'border-primary bg-primary/10'
          : 'border-border hover:border-primary/50 hover:bg-primary/5'
      }`;
    }
    
    if (option === question.correctAnswer) {
      return 'p-4 border rounded-md border-brand-green bg-brand-green/10 text-brand-green';
    }
    
    if (option === selectedOption) {
      return 'p-4 border rounded-md border-destructive bg-destructive/10 text-destructive';
    }
    
    return 'p-4 border rounded-md border-border opacity-50';
  };
  
  return (
    <Card className="w-full max-w-2xl animate-bounce-in shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">
          <span className="mr-2 rounded bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">Multiple Choice</span>
          {question.text}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {question.options.map((option, index) => (
          <div
            key={index}
            className={getOptionClasses(option)}
            onClick={() => handleOptionClick(option)}
          >
            <div className="flex items-center justify-between">
              <span>{option}</span>
              
              {hasSubmitted && option === question.correctAnswer && (
                <Check className="h-5 w-5 text-brand-green" />
              )}
              
              {hasSubmitted && option === selectedOption && option !== question.correctAnswer && (
                <X className="h-5 w-5 text-destructive" />
              )}
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <Button 
          onClick={handleSubmit} 
          disabled={!selectedOption || hasSubmitted}
          className="w-full"
        >
          {hasSubmitted ? (
            selectedOption === question.correctAnswer ? 'Correct!' : 'Incorrect!'
          ) : (
            'Submit Answer'
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default MultipleChoiceQuestion;
