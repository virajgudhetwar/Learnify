import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, Check, Pencil } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

interface ProfileData {
  username: string;
  email: string;
  joinDate: string;
  totalScore: number;
  topicsLearnedCount: number;
  tier: string;
  recentTopics: {
    topicName: string;
    score: number;
    completionDate: string;
    category: string;
  }[];
}

interface EditProfileData {
  username?: string;
  email?: string;
}

const Profile = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { userId } = useParams();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<EditProfileData>({
    username: '',
    email: ''
  });

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchProfileData = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/users/me', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        });
        
        if (response.status === 401) {
          // Token is invalid or expired
          handleLogout();
          return;
        }
        
        if (!response.ok) throw new Error("Failed to fetch profile");
        
        const data = await response.json();
        setProfileData({
          username: data.username,
          email: data.email,
          joinDate: data.joinDate,
          totalScore: data.totalScore,
          topicsLearnedCount: data.topicsLearnedCount,
          tier: data.tier,
          recentTopics: data.recentTopics || []
        });
        setEditData({
          username: data.username,
          email: data.email
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load profile data",
          variant: "destructive",
        });
        handleLogout();
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfileData();
  }, [userId, navigate, toast]);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("username");
    localStorage.removeItem("userTier");
    localStorage.removeItem("userScore");
    localStorage.removeItem("topicsLearnedCount");
    navigate('/login');
  };

  const getInitials = (name: string) => {
    if (!name) return "GU";
    const nameParts = name.trim().split(/\s+/);
    if (nameParts.length >= 2) {
      return `${nameParts[0][0]}${nameParts[nameParts.length-1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (isEditing && profileData) {
      setEditData({
        username: profileData.username,
        email: profileData.email
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      handleLogout();
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/users/${userId || 'me'}`,
        {
          method: "PATCH",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editData),
        }
      );

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (!response.ok) throw new Error("Failed to update profile");

      const updatedData = await response.json();
      setProfileData(prev => prev ? { 
        ...prev, 
        username: updatedData.username || prev.username,
        email: updatedData.email || prev.email
      } : null);
      
      if (updatedData.username) {
        localStorage.setItem("username", updatedData.username);
      }
      
      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
      setIsEditing(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    }
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  if (!profileData) return <div className="flex min-h-screen items-center justify-center">Error loading profile</div>;

  const joinDate = new Date(profileData.joinDate).toLocaleDateString('default', {
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            {/* Profile Header */}
            <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="h-20 w-20 overflow-hidden rounded-full bg-primary/10">
                    <div className="flex h-full items-center justify-center text-xl font-bold text-primary">
                      {getInitials(profileData.username)}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 rounded-full bg-green-500 p-1">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div>
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        name="username"
                        value={editData.username || ''}
                        onChange={handleInputChange}
                        className="text-2xl font-bold bg-background border rounded px-2 py-1 w-full"
                      />
                      <input
                        type="email"
                        name="email"
                        value={editData.email || ''}
                        onChange={handleInputChange}
                        className="text-muted-foreground bg-background border rounded px-2 py-1 w-full"
                      />
                    </div>
                  ) : (
                    <>
                      <h1 className="text-2xl font-bold">{profileData.username}</h1>
                      <p className="text-muted-foreground">{profileData.email}</p>
                    </>
                  )}
                  <p className="text-sm text-muted-foreground mt-1">Learning since {joinDate}</p>
                  <Badge variant="outline" className="bg-amber-50 mt-1">
                    {profileData.tier}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <Button variant="outline" onClick={handleEditToggle}>
                      Cancel
                    </Button>
                    <Button onClick={handleSaveProfile}>
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" className="gap-2" onClick={handleEditToggle}>
                    <Pencil className="h-4 w-4" />
                    <span>Edit Profile</span>
                  </Button>
                )}
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="mb-8 grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="flex flex-col items-center justify-center p-4">
                  <span className="mb-2 text-2xl">🏆</span>
                  <p className="text-2xl font-bold">{profileData.totalScore}</p>
                  <p className="text-xs text-muted-foreground">Total Score</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex flex-col items-center justify-center p-4">
                  <BookOpen className="mb-2 h-6 w-6 text-emerald-500" />
                  <p className="text-2xl font-bold">{profileData.topicsLearnedCount}</p>
                  <p className="text-xs text-muted-foreground">Topics Learned</p>
                </CardContent>
              </Card>
            </div>
            
            {/* Recent Topics Tab */}
            <Tabs defaultValue="topics">
              <TabsList className="w-full">
                <TabsTrigger value="topics" className="flex-1">Recent Topics</TabsTrigger>
              </TabsList>
              
              <TabsContent value="topics" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Topic Scores</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {profileData.recentTopics?.length > 0 ? (
                        profileData.recentTopics.map((topic, index) => (
                          <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                            <div className="flex items-center gap-3">
                              <BookOpen className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{topic.topicName}</p>
                                <p className="text-sm text-muted-foreground">
                                  {topic.category} • {new Date(topic.completionDate).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold">Score - {topic.score}</span>
                              <div className="h-2 w-20 overflow-hidden rounded-full bg-muted">
                                <div 
                                  className={`h-full rounded-full ${
                                    topic.score >= 90 ? 'bg-green-500' :
                                    topic.score >= 70 ? 'bg-blue-500' :
                                    'bg-amber-500'
                                  }`}
                                  style={{ width: `${topic.score}` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-center text-muted-foreground py-4">
                          No recent topics found
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;