import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Navbar from './Navbar';
import Footer from './Footer';

// Form validation schema
const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  subject: z.string().min(5, {
    message: "Subject must be at least 5 characters.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

const ContactPage = () => {
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values); // Replace with actual form submission
    // Add your form submission logic here
    alert("Thank you for your message! We'll get back to you soon.");
    form.reset();
  };

  const contactMethods = [
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email Us",
      description: "Our team will get back to you within 24 hours",
      details: "support@learngame.com",
      action: () => window.location.href = "mailto:support@learngame.com"
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: "Call Us",
      description: "Mon-Fri from 9am to 5pm",
      details: "+1 (555) 123-4567",
      action: () => window.location.href = "tel:+15551234567"
    },
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: "Visit Us",
      description: "Come say hello at our office",
      details: "123 Learning St, Edutech City, 10101",
      action: () => window.open("https://maps.google.com?q=123+Learning+St")
    }
  ];

  return (
    <div className="bg-gradient-to-b from-primary/5 to-background">
       <Navbar />
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Get in Touch
          <span className="block text-primary">We'd Love to Hear From You</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Have questions about our platform or want to provide feedback? Reach out through any of these channels.
        </p>
        <Button 
          onClick={() => navigate('/topics')}
          variant="outline"
          className="gap-2 px-8 py-6 text-lg"
        >
          Explore Topics First
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Contact Methods */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {contactMethods.map((method, index) => (
            <div 
              key={index} 
              className="cursor-pointer rounded-xl border bg-card p-8 text-center shadow-sm transition-all hover:shadow-md hover:bg-primary/5"
              onClick={method.action}
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                {method.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">{method.title}</h3>
              <p className="mb-3 text-muted-foreground">{method.description}</p>
              <p className="font-medium text-primary">{method.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl rounded-xl bg-card p-8 shadow-sm">
            <h2 className="mb-6 text-center text-3xl font-bold text-foreground">Send Us a Message</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input placeholder="What's this about?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Type your message here..." 
                          className="min-h-[150px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" className="w-full gap-2 py-6 text-lg">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>

      {/* Office Hours */}
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-xl bg-card p-8 text-center shadow-sm">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Clock className="h-6 w-6 text-primary" />
          </div>
          <h3 className="mb-2 text-2xl font-bold text-foreground">Our Office Hours</h3>
          <p className="mb-4 text-muted-foreground">
            We're available to answer your questions during these times
          </p>
          <div className="mx-auto max-w-md space-y-2">
            <div className="flex justify-between border-b py-2">
              <span className="font-medium">Monday - Friday</span>
              <span>9:00 AM - 5:00 PM</span>
            </div>
            <div className="flex justify-between border-b py-2">
              <span className="font-medium">Saturday</span>
              <span>10:00 AM - 2:00 PM</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-medium">Sunday</span>
              <span>Closed</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;