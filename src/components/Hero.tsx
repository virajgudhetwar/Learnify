
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, FileUp, Brain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState<'upload' | 'topic' | null>(null);

  const handleGetStarted = () => {
    if (selectedOption === 'upload') {
      navigate('/upload');
    } else if (selectedOption === 'topic') {
      navigate('/topics');
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Learn & Play
          <span className="block text-primary">Turn Any Topic Into a Game</span>
        </h1>
        
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Upload content or choose a topic and our AI will transform it into an 
          interactive learning game. Test your knowledge, earn points, and have fun while learning!
        </p>
        
        <div className="mx-auto mb-10 flex max-w-md flex-col items-center justify-center gap-4 sm:flex-row">
          <Button 
            variant={selectedOption === 'upload' ? 'default' : 'outline'} 
            onClick={() => setSelectedOption('upload')}
            className="w-full flex-1 gap-2 sm:w-auto"
          >
            <FileUp className="h-4 w-4" />
            Upload Content
          </Button>
          
          <Button 
            variant={selectedOption === 'topic' ? 'default' : 'outline'} 
            onClick={() => setSelectedOption('topic')}
            className="w-full flex-1 gap-2 sm:w-auto"
          >
            <Brain className="h-4 w-4" />
            Choose a Topic
          </Button>
        </div>
        
        <Button 
          onClick={handleGetStarted} 
          disabled={!selectedOption}
          className="animate-bounce-in gap-2 px-8 py-6 text-lg"
        >
          Get Started
          <ArrowRight className="h-4 w-4" />
        </Button>
        
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
          <div className="flex flex-col items-center">
            <div className="text-2xl font-bold text-primary">1000+</div>
            <div className="text-sm text-muted-foreground">Topics Available</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl font-bold text-primary">10k+</div>
            <div className="text-sm text-muted-foreground">Active Learners</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl font-bold text-primary">5M+</div>
            <div className="text-sm text-muted-foreground">Questions Generated</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
