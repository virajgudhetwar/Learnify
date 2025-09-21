
import { Trophy } from 'lucide-react';

interface ScoreDisplayProps {
  score: number;
  streak: number;
}

const ScoreDisplay = ({ score, streak }: ScoreDisplayProps) => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 rounded-full bg-brand-green/10 px-4 py-2 text-brand-green">
        <Trophy className="h-5 w-5" />
        <span className="font-bold">{score}</span>
      </div>
      
      {streak > 1 && (
        <div className="rounded-full bg-brand-purple/10 px-4 py-2 text-brand-purple">
          <span className="font-bold">{streak}x Streak!</span>
        </div>
      )}
    </div>
  );
};

export default ScoreDisplay;
