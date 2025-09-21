
import { 
  Brain, 
  Upload, 
  Gamepad2, 
  Heart, 
  Trophy, 
  TrendingUp 
} from 'lucide-react';

const features = [
  {
    icon: <Upload className="h-8 w-8 text-brand-purple" />,
    title: "Upload Content",
    description: "Upload your documents, PDFs, or text to create a personalized learning game."
  },
  {
    icon: <Brain className="h-8 w-8 text-brand-blue" />,
    title: "AI-Powered Learning",
    description: "Our AI analyzes your content and generates customized questions to help you learn."
  },
  {
    icon: <Gamepad2 className="h-8 w-8 text-brand-teal" />,
    title: "Fun Game Mechanics",
    description: "Answer questions correctly to earn points and advance through levels."
  },
  {
    icon: <Heart className="h-8 w-8 text-destructive" />,
    title: "Lives System",
    description: "Start with limited lives and try to answer as many questions as possible."
  },
  {
    icon: <Trophy className="h-8 w-8 text-brand-green" />,
    title: "Competitive Leaderboards",
    description: "Compare your scores with others and climb to the top of the rankings."
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: "Track Progress",
    description: "Monitor your learning journey with detailed performance analytics."
  }
];

const Features = () => {
  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          How It Works
        </h2>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
