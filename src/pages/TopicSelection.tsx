
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  BookOpen, 
  Code, 
  Globe, 
  Calculator, 
  FlaskConical, 
  Music, 
  Heart, 
  History, 
  Search, 
  ArrowRight 
} from 'lucide-react';

const popularTopics = [
  { icon: <BookOpen className="h-8 w-8" />, name: "Literature", color: "bg-blue-100 text-blue-600" },
  { icon: <Code className="h-8 w-8" />, name: "Programming", color: "bg-purple-100 text-purple-600" },
  { icon: <Globe className="h-8 w-8" />, name: "Geography", color: "bg-green-100 text-green-600" },
  { icon: <Calculator className="h-8 w-8" />, name: "Mathematics", color: "bg-red-100 text-red-600" },
  { icon: <FlaskConical className="h-8 w-8" />, name: "Science", color: "bg-yellow-100 text-yellow-600" },
  { icon: <Music className="h-8 w-8" />, name: "Music", color: "bg-indigo-100 text-indigo-600" },
  { icon: <Heart className="h-8 w-8" />, name: "Health", color: "bg-pink-100 text-pink-600" },
  { icon: <History className="h-8 w-8" />, name: "History", color: "bg-orange-100 text-orange-600" }
];

const TopicSelection = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  
  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
  };
  
  const handleContinue = () => {
    if (selectedTopic || searchTerm) {
      const finalTopic = selectedTopic || searchTerm;
      // Pass the selected topic as state when navigating to the /game-setup route
      navigate('/game-setup', { state: { topic: finalTopic } });


    }
  };
  
  
  const filteredTopics = popularTopics.filter(topic => 
    topic.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-6 text-center text-3xl font-bold">Choose a Topic</h1>
            <p className="mb-8 text-center text-muted-foreground">
              Select a topic you'd like to learn about or enter a custom topic below.
            </p>
            
            <div className="mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search for a topic or enter your own..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <h2 className="mb-4 text-xl font-semibold">Popular Topics</h2>
            <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {filteredTopics.map((topic, index) => (
                <Card 
                  key={index}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedTopic === topic.name ? 'border-primary ring-2 ring-primary/20' : ''
                  }`}
                  onClick={() => handleTopicSelect(topic.name)}
                >
                  <CardContent className="flex flex-col items-center p-4">
                    <div className={`mb-3 flex h-16 w-16 items-center justify-center rounded-full ${topic.color}`}>
                      {topic.icon}
                    </div>
                    <span className="text-center font-medium">{topic.name}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="flex justify-center">
              <Button 
                onClick={handleContinue} 
                disabled={!selectedTopic && !searchTerm}
                className="gap-2 px-8"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TopicSelection;
