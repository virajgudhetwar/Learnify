
import { Button } from '@/components/ui/button';
import { Trophy, Home, RotateCcw, Share2 } from 'lucide-react';

interface GameOverModalProps {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  onRestart: () => void;
  onHome: () => void;
  topic: string; // Add this line
}
const GameOverModal = ({ 
  score, 
  correctAnswers, 
  totalQuestions, 
  onRestart, 
  onHome, 
  topic // Destructure the new prop
}: GameOverModalProps) => {
  const accuracyPercentage = Math.round((correctAnswers / totalQuestions) * 100);
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Trophy className="h-10 w-10 text-primary" />
          </div>
          <h2 className="mb-2 text-2xl font-bold">Game Over!</h2>
          <div className="text-center">
            <p className="text-muted-foreground">
              You got {correctAnswers} out of {totalQuestions} questions correct ({accuracyPercentage}%)
            </p>
            <p className="mt-2 font-medium">
              Total Score: {score} points
            </p>
          </div>
        </div>
        
        <div className="mb-6 overflow-hidden rounded-lg bg-muted">
          <div 
            className="h-2 bg-primary transition-all duration-1000" 
            style={{ width: `${accuracyPercentage}%` }}
          />
        </div>
        
        
        <div className="grid gap-4 sm:grid-cols-2">
          <Button variant="outline" onClick={onRestart} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Play Again
          </Button>
          <Button variant="outline" onClick={onHome} className="gap-2">
            <Home className="h-4 w-4" />
            Home
          </Button>
          <Button className="sm:col-span-2 gap-2">
            <Share2 className="h-4 w-4" />
            Share Score
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
