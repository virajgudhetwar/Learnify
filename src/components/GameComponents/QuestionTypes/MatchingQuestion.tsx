import React, { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MatchingQuestion as MatchingQuestionType } from '@/types/questionTypes';

interface MatchingQuestionProps {
  question: MatchingQuestionType;
  onAnswer: (isCorrect: boolean) => void;
}

const MatchingQuestion: React.FC<MatchingQuestionProps> = ({ question, onAnswer }) => {
  // Initialize matches state with null values for each left item
  const [matches, setMatches] = useState<Record<string, string | null>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  
  // Reset state when question changes
  useEffect(() => {
    setMatches(
      question.pairs.reduce((acc, pair) => ({
        ...acc,
        [pair.left]: null
      }), {})
    );
    setHasSubmitted(false);
  }, [question]);

  // Create a randomized list of right-side options
  const rightOptions = useMemo(() => {
    const options = question.pairs.map(pair => pair.right);
    // Fisher-Yates shuffle algorithm
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return options;
  }, [question.pairs]);

  const handleMatch = (left: string, right: string) => {
    if (hasSubmitted) return;
    
    setMatches(prev => ({
      ...prev,
      [left]: right
    }));
  };
  
  const handleSubmit = () => {
    if (hasSubmitted || Object.values(matches).some(v => v === null)) {
      return;
    }
    
    // Check if all matches are correct
    const isCorrect = question.pairs.every(pair => 
      matches[pair.left] === pair.right
    );
    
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
            Match the Pairs
          </span>
          {question.text}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {question.pairs.map(({ left, right: correctRight }) => {
            const selectedRight = matches[left];
            const isCorrect = hasSubmitted && selectedRight === correctRight;
            
            return (
              <div key={left} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="w-full rounded-md border border-border bg-background p-3 font-medium sm:w-1/2">
                  {left}
                </div>
                
                <div className="flex w-full items-center gap-2 sm:w-1/2">
                  <Select
                    value={selectedRight || ''}
                    onValueChange={(value) => handleMatch(left, value)}
                    disabled={hasSubmitted}
                  >
                    <SelectTrigger className={`w-full ${
                      hasSubmitted
                        ? isCorrect
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-red-500 bg-red-50 text-red-700'
                        : ''
                    }`}>
                      <SelectValue placeholder="Select match" />
                    </SelectTrigger>
                    <SelectContent>
                      {rightOptions.map(right => (
                        <SelectItem 
                          key={right} 
                          value={right}
                          disabled={Object.values(matches).includes(right) && matches[left] !== right}
                        >
                          {right}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {hasSubmitted && (
                    isCorrect ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : (
                      <div className="flex items-center gap-1">
                        <X className="h-5 w-5 text-red-500" />
                        <span className="text-sm text-green-600">
                          {correctRight}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          onClick={handleSubmit} 
          disabled={hasSubmitted || Object.values(matches).some(v => v === null)}
          className="w-full"
        >
          {hasSubmitted
            ? question.pairs.every(pair => matches[pair.left] === pair.right)
              ? 'Correct!'
              : 'Incorrect!'
            : 'Submit Answer'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default MatchingQuestion;