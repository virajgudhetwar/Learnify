import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, ArrowUp, ArrowDown, GripVertical } from 'lucide-react';
import { OrderQuestion as OrderQuestionType } from '@/types/questionTypes';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { useEffect } from 'react';


interface OrderQuestionProps {
  question: OrderQuestionType;
  onAnswer: (isCorrect: boolean) => void;
}

const OrderQuestion: React.FC<OrderQuestionProps> = ({ question, onAnswer }) => {
  const [items, setItems] = useState<string[]>([]);
const [hasSubmitted, setHasSubmitted] = useState(false);

// Shuffle and reset items when question changes
useEffect(() => {
  const shuffled = [...question.options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  setItems(shuffled);
  setHasSubmitted(false);
}, [question]);


  // Handle drag and drop reordering
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination || hasSubmitted) return;
    
    const newItems = Array.from(items);
    const [removed] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, removed);
    
    setItems(newItems);
  };

  // Manual reordering with buttons
  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (hasSubmitted) return;
    
    const newItems = [...items];
    if (direction === 'up' && index > 0) {
      [newItems[index], newItems[index - 1]] = [newItems[index - 1], newItems[index]];
    } else if (direction === 'down' && index < newItems.length - 1) {
      [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
    }
    setItems(newItems);
  };

  const handleSubmit = () => {
    if (hasSubmitted) return;
  
    const currentOrderIndices = items.map(item =>
      question.options.indexOf(item)
    );
  
    const isCorrect = JSON.stringify(currentOrderIndices) ===
                      JSON.stringify(question.correctOrder);
  
    setHasSubmitted(true);
  
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };
  

  // Check if an item is in the correct position (for feedback)
  const isCorrectPosition = (item: string, index: number) => {
    const correctItem = question.options[question.correctOrder[index]];
    return hasSubmitted && item === correctItem;
  };

  return (
    <Card className="w-full max-w-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">
          <span className="mr-2 rounded bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
            Arrange in Order
          </span>
          {question.text}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="droppable">
            {(provided) => (
              <div 
                {...provided.droppableProps} 
                ref={provided.innerRef}
                className="space-y-2"
              >
                {items.map((item, index) => (
                  <Draggable 
                    key={`${item}-${index}`}
                    draggableId={`${item}-${index}`} 
                    index={index}
                    isDragDisabled={hasSubmitted}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`flex items-center justify-between rounded-md border p-3 ${
                          hasSubmitted
                            ? isCorrectPosition(item, index)
                              ? 'border-green-500 bg-green-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {!hasSubmitted && (
                            <span 
                              {...provided.dragHandleProps}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <GripVertical className="h-4 w-4" />
                            </span>
                          )}
                          <span className="font-medium">{item}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          {!hasSubmitted && (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => moveItem(index, 'up')}
                                disabled={index === 0}
                                className="h-8 w-8"
                              >
                                <ArrowUp className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => moveItem(index, 'down')}
                                disabled={index === items.length - 1}
                                className="h-8 w-8"
                              >
                                <ArrowDown className="h-4 w-4" />
                              </Button>
                            </>
                          )}

                          {hasSubmitted && (
                            isCorrectPosition(item, index) ? (
                              <Check className="h-5 w-5 text-green-500" />
                            ) : (
                              <div className="flex items-center gap-1">
                                <X className="h-5 w-5 text-red-500" />
                                <span className="text-sm text-green-600">
                                  {question.options[question.correctOrder[index]]}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleSubmit}
          disabled={hasSubmitted}
          className="w-full"
        >
          {hasSubmitted
            ? JSON.stringify(items.map(item => question.options.indexOf(item))) === 
              JSON.stringify(question.correctOrder)
              ? 'Correct!'
              : 'Incorrect!'
            : 'Submit Answer'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default OrderQuestion;