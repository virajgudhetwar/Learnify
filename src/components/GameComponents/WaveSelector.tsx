
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import { Wave } from '@/types/questionTypes';

interface WaveSelectorProps {
  availableWaves: Wave[];
  selectedWaves: Wave[];
  maxWaves: number;
  onWaveCountChange: (count: number) => void;
  onWaveSelect: (wave: Wave) => void;
  onWaveDeselect: (waveId: string) => void;
}

const WaveSelector: React.FC<WaveSelectorProps> = ({
  availableWaves,
  selectedWaves,
  maxWaves,
  onWaveCountChange,
  onWaveSelect,
  onWaveDeselect,
}) => {
  const handleWaveToggle = (wave: Wave) => {
    const isSelected = selectedWaves.some(w => w.id === wave.id);
    if (isSelected) {
      onWaveDeselect(wave.id);
    } else if (selectedWaves.length < maxWaves) {
      onWaveSelect(wave);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Game Waves</CardTitle>
          <CardDescription>Select how many waves you want to play</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Waves: {maxWaves}</span>
              <span className="text-sm font-medium">{maxWaves} wave{maxWaves !== 1 ? 's' : ''}</span>
            </div>
            <Slider
              value={[maxWaves]}
              min={1}
              max={5}
              step={1}
              onValueChange={(value) => onWaveCountChange(value[0])}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {availableWaves.map((wave) => {
          const isSelected = selectedWaves.some(w => w.id === wave.id);
          const isDisabled = !isSelected && selectedWaves.length >= maxWaves;
          
          return (
            <Card 
              key={wave.id}
              className={`cursor-pointer transition-all ${
                isSelected ? 'ring-2 ring-primary border-primary' : ''
              } ${isDisabled ? 'opacity-50' : 'hover:shadow-md'}`}
              onClick={() => !isDisabled && handleWaveToggle(wave)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{wave.name}</CardTitle>
                  {isSelected && (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  )}
                </div>
                <CardDescription>
                  {wave.questionCount} Questions • {wave.difficulty || 'Mixed'} Difficulty
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {wave.questionTypes.map((type) => (
                    <Badge key={type} variant="secondary">
                      {type === 'multiple-choice' && 'MCQ'}
                      {type === 'true-false' && 'True/False'}
                      {type === 'order' && 'Ordering'}
                      {type === 'matching' && 'Matching'}
                      {type === 'fill-blank' && 'Fill Blanks'}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default WaveSelector;
