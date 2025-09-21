
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "College Student",
    avatarSrc: "",
    avatarFallback: "AJ",
    content: "This platform transformed how I study for exams. The gamification makes learning fun and engaging!"
  },
  {
    name: "Sarah Miller",
    role: "Language Learner",
    avatarSrc: "",
    avatarFallback: "SM",
    content: "I've tried many learning apps, but this one keeps me coming back. The AI-generated questions are spot-on!"
  },
  {
    name: "Robert Chen",
    role: "Software Developer",
    avatarSrc: "",
    avatarFallback: "RC",
    content: "Used this to prepare for certification exams. The leaderboard feature motivated me to keep improving."
  }
];

const Testimonials = () => {
  return (
    <div className="bg-primary/5 py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          What Our Users Say
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Join thousands of learners who have transformed their learning experience with our platform.
        </p>
        
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="overflow-hidden bg-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar>
                    {testimonial.avatarSrc && <AvatarImage src={testimonial.avatarSrc} />}
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.avatarFallback}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-muted-foreground">{testimonial.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
