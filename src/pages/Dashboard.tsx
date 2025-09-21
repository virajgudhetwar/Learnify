import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Award, BookOpen, BarChart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

interface DashboardData {
  totalScore: number;
  rank: number;
  topicsCompleted: number;
  averageAccuracy: number;
  recentActivities: {
    topic: string;
    score: number;
    date: string;
    accuracy: number;
  }[];
}

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Hardcoded recommended topics (can be moved to backend later)
  const recommendedTopics = [
    {
      name: "AI",
      description: "Learn about artificial intelligence and machine learning",
      icon: <BookOpen className="h-6 w-6 text-indigo-600" />,
      color: "bg-indigo-100"
    },
    {
      name: "Data Structures",
      description: "Master fundamental data structures and algorithms",
      icon: <BookOpen className="h-6 w-6 text-green-600" />,
      color: "bg-green-100"
    },
    {
      name: "Algorithms",
      description: "Understand problem-solving techniques and complexity analysis",
      icon: <BarChart className="h-6 w-6 text-yellow-600" />,
      color: "bg-yellow-100"
    }
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/users/dashboard", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const data = await response.json();
        setDashboardData(data);
      } catch (error) {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Failed to load dashboard",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [toast]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-gray-50 py-8">
          <div className="container mx-auto px-4">
            <p>Loading dashboard...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-gray-50 py-8">
          <div className="container mx-auto px-4">
            <p className="text-red-500">Failed to load dashboard data</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <h1 className="mb-6 text-3xl font-bold">Dashboard</h1>
          
          {/* Stats Overview */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="flex items-center p-6">
                <div className="mr-4 rounded-full bg-primary/10 p-3">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Score</p>
                  <h3 className="text-2xl font-bold">{dashboardData.totalScore.toLocaleString()}</h3>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center p-6">
                <div className="mr-4 rounded-full bg-green-100 p-3">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Your Rank</p>
                  <h3 className="text-2xl font-bold">#{dashboardData.rank}</h3>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center p-6">
                <div className="mr-4 rounded-full bg-blue-100 p-3">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Topics Completed</p>
                  <h3 className="text-2xl font-bold">{dashboardData.topicsCompleted}</h3>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center p-6">
                <div className="mr-4 rounded-full bg-purple-100 p-3">
                  <BarChart className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Accuracy</p>
                  <h3 className="text-2xl font-bold">{Math.round(dashboardData.averageAccuracy)}</h3>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Recent Activity */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Topic</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Date</TableHead>
                    {/* <TableHead>Accuracy</TableHead> */}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dashboardData.recentActivities.map((activity, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{activity.topic}</TableCell>
                      <TableCell>{activity.score}</TableCell>
                      <TableCell>{new Date(activity.date).toLocaleDateString()}</TableCell>
                      {/* <TableCell>{Math.round(activity.accuracy)}</TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          
          {/* Recommended Topics */}
          <h2 className="mb-4 text-xl font-semibold">Recommended Topics</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedTopics.map((topic, index) => (
              <Card key={index} className="hover:shadow-md">
                <CardContent className="p-6">
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${topic.color}`}>
                    {topic.icon}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{topic.name}</h3>
                  <p className="text-muted-foreground">{topic.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;