import React from 'react';
import { 
  MultipleChoiceQuestion as MultipleChoiceQuestionType,
  TrueFalseQuestion as TrueFalseQuestionType,
  OrderQuestion as OrderQuestionType,
  MatchingQuestion as MatchingQuestionType,
  FillBlankQuestion as FillBlankQuestionType,
  Question 
} from '@/types/questionTypes';
import MultipleChoiceQuestion from './QuestionTypes/MultipleChoiceQuestion';
import TrueFalseQuestion from './QuestionTypes/TrueFalseQuestion';
import OrderQuestion from './QuestionTypes/OrderQuestion';
import MatchingQuestion from './QuestionTypes/MatchingQuestion';
import FillBlankQuestion from './QuestionTypes/FillBlankQuestion';

interface QuestionCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  const renderQuestion = () => {
    try {
      switch (question.type) {
        case 'multiple-choice':
          return (
            <MultipleChoiceQuestion 
              question={question as MultipleChoiceQuestionType} 
              onAnswer={onAnswer} 
            />
          );
        case 'true-false':
          return (
            <TrueFalseQuestion 
              question={question as TrueFalseQuestionType} 
              onAnswer={onAnswer} 
            />
          );
        case 'order':
          return (
            <OrderQuestion 
              question={question as OrderQuestionType} 
              onAnswer={onAnswer} 
            />
          );
        case 'matching':
          return (
            <MatchingQuestion 
              question={question as MatchingQuestionType} 
              onAnswer={onAnswer} 
            />
          );
        case 'fill-blank':
          return (
            <FillBlankQuestion 
              question={question as FillBlankQuestionType} 
              onAnswer={onAnswer} 
            />
          );
        default:
          throw new Error(`Unsupported question type: ${(question as Question).type}`);
      }
    } catch (error) {
      console.error('Error rendering question:', error);
      return (
        <div className="p-4 rounded-md bg-red-50 border border-red-200">
          <h3 className="text-red-600 font-medium">Error loading question</h3>
          <p className="text-red-500 text-sm mt-1">
            {error instanceof Error ? error.message : 'Unknown error occurred'}
          </p>
        </div>
      );
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {renderQuestion()}
    </div>
  );
};

export default QuestionCard;