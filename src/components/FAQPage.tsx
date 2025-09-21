import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown, ChevronUp, FileUp, Brain, Gamepad, Trophy, Users, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
const FAQPage = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do I get started with learning games?",
      answer: "You can either upload your own content (PDFs, text) or choose from our library of topics. Our AI will instantly generate interactive learning games based on your selection.",
      icon: <Gamepad className="h-5 w-5 text-primary" />
    },
    {
      question: "What types of games can I play?",
      answer: "We offer multiple game formats including quizzes, flashcards, matching games, and fill-in-the-blank challenges. All games are automatically generated based on your content.",
      icon: <Trophy className="h-5 w-5 text-primary" />
    },
    {
      question: "Can I track my learning progress?",
      answer: "Yes! You'll earn points for correct answers, maintain streaks, and see your ranking on our leaderboard. Your dashboard tracks all completed topics and scores.",
      icon: <Users className="h-5 w-5 text-primary" />
    },
    {
      question: "What topics are available?",
      answer: "We have 1000+ topics across various subjects including science, history, languages, and more. New topics are added weekly based on user demand.",
      icon: <BookOpen className="h-5 w-5 text-primary" />
    },
    {
      question: "How does the AI generate questions?",
      answer: "Our AI analyzes your content to identify key concepts and relationships, then creates questions at different difficulty levels to ensure comprehensive learning.",
      icon: <Brain className="h-5 w-5 text-primary" />
    }
    // {
    //   question: "Can I share my created games with others?",
    //   answer: "Absolutely! You can share game links with friends or classmates. Shared games appear in their 'Friends Activities' section.",
    //   icon: <FileUp className="h-5 w-5 text-primary" />
    // }
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-gradient-to-b from-primary/5 to-background">
      <Navbar />
      <div className="container mx-auto px-4 py-14">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Find answers to common questions about our learning platform and game features.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <button
                className="flex w-full items-center justify-between text-left"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-2">
                    {faq.icon}
                  </div>
                  <h3 className="text-lg font-medium text-foreground">
                    {faq.question}
                  </h3>
                </div>
                {activeIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-primary" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                )}
              </button>
              
              {activeIndex === index && (
                <div className="mt-4 pl-14 pr-4 text-muted-foreground">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="mb-4 text-2xl font-bold text-foreground">
            Ready to start learning?
          </h2>
          <p className="mb-6 text-muted-foreground">
            Transform any topic into an engaging game experience.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              onClick={() => navigate('/upload')}
              className="gap-2 px-8 py-6 text-lg"
            >
              <FileUp className="h-4 w-4" />
              Upload Content
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              onClick={() => navigate('/topics')}
              variant="outline"
              className="gap-2 px-8 py-6 text-lg"
            >
              <Brain className="h-4 w-4" />
              Browse Topics
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FAQPage;