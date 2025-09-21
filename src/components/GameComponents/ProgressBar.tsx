
import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar = ({ current, total }: ProgressBarProps) => {
  const percentage = Math.round((current / total) * 100);
  
  return (
    <div className="w-full">
      <Progress value={percentage} className="h-2" />
      <div className="mt-1 flex justify-between text-xs text-muted-foreground">
        <span>Question {current} of {total}</span>
        <span>{percentage}% Complete</span>
      </div>
    </div>
  );
};

export default ProgressBar;
