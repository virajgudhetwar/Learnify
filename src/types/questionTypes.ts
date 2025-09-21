
export interface BaseQuestion {
  id: string;
  type: QuestionType;
  text: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export type QuestionType = 
  | 'multiple-choice' 
  | 'true-false' 
  | 'order' 
  | 'matching' 
  | 'fill-blank';

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  correctAnswer: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  correctAnswer: boolean;
}

export interface OrderQuestion extends BaseQuestion {
  type: 'order';
  options: string[];
  correctOrder: string[];
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  pairs: Array<{left: string, right: string}>;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill-blank';
  blanks: string[];
  correctAnswers: string[];
}

export type Question = 
  | MultipleChoiceQuestion 
  | TrueFalseQuestion 
  | OrderQuestion 
  | MatchingQuestion 
  | FillBlankQuestion;

export interface Wave {
  id: string;
  name: string;
  questionTypes: QuestionType[];
  questionCount: number;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface GameConfig {
  waves: number;
  selectedWaves: Wave[];
  lives: number;
}
