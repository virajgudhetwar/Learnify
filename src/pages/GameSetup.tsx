import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import WaveSelector from '@/components/GameComponents/WaveSelector';
import { Wave, GameConfig } from '@/types/questionTypes';
import { useToast } from '@/hooks/use-toast';

// Sample wave data - in a real app, this would come from an API
const availableWaves: Wave[] = [
  {
    id: '1',
    name: 'Basics',
    questionTypes: ['multiple-choice', 'true-false'],
    questionCount: 5,
    difficulty: 'easy',
  },
  {
    id: '2',
    name: 'Intermediate',
    questionTypes: ['multiple-choice', 'true-false', 'fill-blank'],
    questionCount: 5,
    difficulty: 'medium',
  },
  {
    id: '3',
    name: 'Advanced',
    questionTypes: ['multiple-choice', 'order', 'matching'],
    questionCount: 5,
    difficulty: 'hard',
  },
  {
    id: '4',
    name: 'Matching Masters',
    questionTypes: ['matching'],
    questionCount: 5,
    difficulty: 'medium',
  },
  {
    id: '5',
    name: 'Ordering Challenge',
    questionTypes: ['order'],
    questionCount: 5,
    difficulty: 'hard',
  },
  {
    id: '6',
    name: 'Fill the Gaps',
    questionTypes: ['fill-blank'],
    questionCount: 5,
    difficulty: 'medium',
  },
];

const GameSetup: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();
  
  const [waveCount, setWaveCount] = useState(3);
  const [selectedWaves, setSelectedWaves] = useState<Wave[]>([availableWaves[0]]);
  const [lives, setLives] = useState(3);
  const { topic } = location.state || { topic: 'AI' }; // Get the topic from the location state

  useEffect(() => {
    if (!topic) {
      toast({
        title: 'No Topic Found',
        description: 'Please go back and select a topic.',
        variant: 'destructive',
      });
    }
  }, [topic, toast]);

  const handleWaveSelection = (wave: Wave) => {
    setSelectedWaves((prev) => [...prev, wave]);
  };
  
  const handleWaveDeselection = (waveId: string) => {
    setSelectedWaves((prev) => prev.filter((wave) => wave.id !== waveId));
  };
  
  const handleWaveCountChange = (count: number) => {
    setWaveCount(count);
    // Ensure we don't have more selected waves than the new wave count
    if (selectedWaves.length > count) {
      setSelectedWaves((prev) => prev.slice(0, count));
    }
  };

  const refreshToken = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/users/refresh', {
        method: 'POST',
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Token refresh failed');
      const data = await response.json();
      localStorage.setItem('jwtToken', data.token);
      return data.token;
    } catch (error) {
      // Redirect to login if refresh fails
      navigate('/login');
      return null;
    }
  };

  const handleStartGame = async () => {
    if (selectedWaves.length === 0) {
      toast({
        title: 'No waves selected',
        description: 'Please select at least one wave to start the game',
        variant: 'destructive',
      });
      return;
    }

    try {
      const token = localStorage.getItem('jwtToken');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('http://localhost:8080/api/ai/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          topic,
          selectedQuestionTypes: Array.from(
            new Set(selectedWaves.flatMap(wave => wave.questionTypes)))
        }),
      });

      if (response.status === 401) {
        // Try to refresh token first
        const newToken = await refreshToken();
        if (newToken) {
          return handleStartGame(); // Retry with new token
        }
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
       
  navigate('/game', { 
    state: { 
      gameConfig: {
        waves: waveCount,
        selectedWaves,
        lives,
        topic // Make sure to include the topic here
      }, 
      questions: data,
      topic // Include topic at root level too for easy access
    } 
  });
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error generating quiz',
        description: error instanceof Error ? error.message : 'Unknown error occurred',
        variant: 'destructive',
      });
    }
  };
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Game Setup</h1>
          <p className="text-muted-foreground">Configure your game experience</p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Lives</CardTitle>
                <CardDescription>Choose how many lives you want to start with</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Lives: {lives}</span>
                    <span className="text-sm font-medium">{lives} {lives === 1 ? 'life' : 'lives'}</span>
                  </div>
                  <Slider
                    value={[lives]}
                    min={1}
                    max={5}
                    step={1}
                    onValueChange={(value) => setLives(value[0])}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
            
            <div className="mt-8">
              <Button
                size="lg"
                onClick={handleStartGame}
                className="w-full"
                disabled={selectedWaves.length === 0 || selectedWaves.length < waveCount}
              >
                Start Game
              </Button>
            </div>
          </div>
          
          <div>
            <WaveSelector
              availableWaves={availableWaves}
              selectedWaves={selectedWaves}
              maxWaves={waveCount}
              onWaveCountChange={handleWaveCountChange}
              onWaveSelect={handleWaveSelection}
              onWaveDeselect={handleWaveDeselection}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default GameSetup;