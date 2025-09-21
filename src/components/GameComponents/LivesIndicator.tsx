
import { Heart } from 'lucide-react';

interface LivesIndicatorProps {
  lives: number;
  maxLives: number;
}

const LivesIndicator = ({ lives, maxLives }: LivesIndicatorProps) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxLives }).map((_, index) => (
        <Heart
          key={index}
          className={`h-6 w-6 transition-all duration-300 ${
            index < lives 
              ? 'fill-destructive text-destructive animate-pulse-heart' 
              : 'fill-muted text-muted'
          }`}
        />
      ))}
    </div>
  );
};

export default LivesIndicator;
