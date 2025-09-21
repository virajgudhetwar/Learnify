import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Trophy, Medal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Leader {
  rank: number;
  username: string;
  totalScore: number;
  topicsCompleted: number;
}

const Leaderboard = () => {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/users/leaderboard", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch leaderboard data");
        }

        const data = await response.json();
        setLeaders(data);
      } catch (error) {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Failed to load leaderboard",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLeaders();
  }, [toast]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-gradient-to-b from-amber-50 to-background py-12">
          <div className="container mx-auto px-4">
            <div className="text-center">Loading leaderboard...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-gradient-to-b from-amber-50 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <h1 className="mb-3 text-3xl font-bold">Leaderboard</h1>
              <p className="text-muted-foreground">
                See how you stack up against other learners
              </p>
            </div>
            
            {/* Top 3 Winners Showcase */}
            {leaders.length >= 3 && (
              <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                {/* 2nd Place */}
                <div className="order-1 flex flex-col items-center sm:order-none">
                  <div className="relative mb-2">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Medal className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="h-16 w-16 overflow-hidden rounded-full bg-gray-200">
                      <div className="flex h-full items-center justify-center text-lg font-bold">
                        {leaders[1].username.substring(0, 2).toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <p className="font-medium">{leaders[1].username}</p>
                  <p className="text-sm text-muted-foreground">
                    {leaders[1].totalScore.toLocaleString()} pts
                  </p>
                </div>
                
                {/* 1st Place */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-2">
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                      <Trophy className="h-10 w-10 text-amber-400" />
                    </div>
                    <div className="h-20 w-20 overflow-hidden rounded-full bg-amber-100">
                      <div className="flex h-full items-center justify-center text-xl font-bold">
                        {leaders[0].username.substring(0, 2).toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <p className="text-lg font-medium">{leaders[0].username}</p>
                  <p className="text-muted-foreground">
                    {leaders[0].totalScore.toLocaleString()} pts
                  </p>
                </div>
                
                {/* 3rd Place */}
                <div className="order-2 flex flex-col items-center sm:order-none">
                  <div className="relative mb-2">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Medal className="h-8 w-8 text-amber-700" />
                    </div>
                    <div className="h-16 w-16 overflow-hidden rounded-full bg-amber-50">
                      <div className="flex h-full items-center justify-center text-lg font-bold">
                        {leaders[2].username.substring(0, 2).toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <p className="font-medium">{leaders[2].username}</p>
                  <p className="text-sm text-muted-foreground">
                    {leaders[2].totalScore.toLocaleString()} pts
                  </p>
                </div>
              </div>
            )}
            
            {/* Leaderboard Table */}
            <Card>
              <CardHeader className="bg-muted/50 pb-0">
                <CardTitle className="flex items-center gap-2">
                  <span>Global Rankings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0 pt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">Rank</TableHead>
                      <TableHead>Username</TableHead>
                      <TableHead className="text-right">Score</TableHead>
                      <TableHead className="text-right">Topics</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaders.map((leader) => (
                      <TableRow key={leader.rank}>
                        <TableCell className="font-medium">{leader.rank}</TableCell>
                        <TableCell>{leader.username}</TableCell>
                        <TableCell className="text-right">
                          {leader.totalScore.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          {leader.topicsCompleted}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Leaderboard;