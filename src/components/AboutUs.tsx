import { Button } from '@/components/ui/button';
import { ArrowRight, BrainCircuit, Gamepad, Rocket, Users, BookOpen, BarChart, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import TeamMemberCard from './TeamMemberCard';
import Navbar from './Navbar';
import Footer from './Footer';
const AboutUs = () => {
  const navigate = useNavigate();

  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      bio: "Education technology enthusiast with a passion for gamified learning",
      image: "/team/alex.jpg" // Replace with actual image paths
    },
    {
      name: "Sarah Chen",
      role: "Lead Developer",
      bio: "AI and machine learning specialist focused on educational applications",
      image: "/team/sarah.jpg"
    },
    {
      name: "Michael Rodriguez",
      role: "Content Director",
      bio: "Former teacher with expertise in curriculum design and knowledge retention",
      image: "/team/michael.jpg"
    },
    {
      name: "Emily Park",
      role: "UX Designer",
      bio: "Specializes in creating engaging, intuitive learning experiences",
      image: "/team/emily.jpg"
    }
  ];

  const stats = [
    { value: "1000+", label: "Topics Available", icon: <BookOpen className="h-6 w-6" /> },
    { value: "10k+", label: "Active Learners", icon: <Users className="h-6 w-6" /> },
    { value: "5M+", label: "Questions Generated", icon: <BarChart className="h-6 w-6" /> },
    { value: "98%", label: "User Satisfaction", icon: <Award className="h-6 w-6" /> }
  ];

  return (
    <div className="bg-gradient-to-b from-primary/5 to-background">
       <Navbar />
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          <Rocket className="mr-2 h-4 w-4" />
          Transforming Education Since 2023
        </div>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Learning Reimagined
          <span className="block text-primary">Through Play</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          We're on a mission to make learning engaging, effective, and accessible to everyone through the power of gamification and AI.
        </p>
        <Button 
          onClick={() => navigate('/topics')}
          className="gap-2 px-8 py-6 text-lg"
        >
          Explore Topics
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center gap-12 md:flex-row">
          <div className="flex-1">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2023 by a team of educators and technologists, we recognized that traditional learning methods often fail to engage modern learners. 
                Our platform was born from a simple idea: what if learning felt as compelling as your favorite game?
              </p>
              <p>
                We've combined cutting-edge AI with proven pedagogical techniques to create a learning experience that's not just effective, but genuinely enjoyable.
              </p>
              <p>
                Today, we serve thousands of learners worldwide, helping them master everything from academic subjects to professional skills.
              </p>
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-primary/10 p-8">
            <div className="flex items-center gap-4">
              <BrainCircuit className="h-12 w-12 text-primary" />
              <div>
                <h3 className="text-xl font-bold text-foreground">Our Vision</h3>
                <p className="text-muted-foreground">
                  To become the most engaging and effective learning platform worldwide
                </p>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <Gamepad className="h-12 w-12 text-primary" />
              <div>
                <h3 className="text-xl font-bold text-foreground">Our Mission</h3>
                <p className="text-muted-foreground">
                  Make learning addictive through gamification and personalized AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">By The Numbers</h2>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">Meet The Team</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <TeamMemberCard 
              key={index}
              name={member.name}
              role={member.role}
              bio={member.bio}
              image={member.image}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">Ready to Transform Your Learning?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Join thousands of learners who are already experiencing the future of education.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              onClick={() => navigate('/upload')}
              className="gap-2 px-8 py-6 text-lg"
            >
              <BookOpen className="h-4 w-4" />
              Upload Your Content
            </Button>
            <Button 
              onClick={() => navigate('/topics')}
              variant="outline"
              className="gap-2 px-8 py-6 text-lg"
            >
              <Gamepad className="h-4 w-4" />
              Browse Game Topics
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUs;