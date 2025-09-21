import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotificationsPopover from "./NotificationsPopover";
import UserProfile from "./UserProfile";
import MobileNav from "./MobileNav";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { isMobile } = useIsMobile();
  
  // Get user data from localStorage
  const username = localStorage.getItem("username");
  const tier = localStorage.getItem("userTier");
  const score = localStorage.getItem("userScore");
  
  // Check authentication by presence of JWT token
  const isAuthenticated = !!localStorage.getItem("jwtToken");

  const handleLogout = () => {
    // Clear all auth data
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("username");
    localStorage.removeItem("userTier");
    localStorage.removeItem("userScore");
    localStorage.removeItem("topicsLearnedCount");
    localStorage.removeItem("rememberMe");
    
    // Redirect to login
    navigate("/login");
  };

  return (
    <TooltipProvider>
      <nav className="border-b bg-white shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <BookOpen className="h-6 w-6" />
            <span>LearnPlay</span>
          </Link>
          
          {isAuthenticated && (
            <>
              <div className="hidden md:flex items-center gap-4">
                <Link to="/dashboard" className="text-muted-foreground hover:text-foreground">
                  Dashboard
                </Link>
                <Link to="/topics" className="text-muted-foreground hover:text-foreground">
                  Topics
                </Link>
                <Link to="/game-setup" className="text-muted-foreground hover:text-foreground">
                  Play Game
                </Link>
                <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground">
                  Leaderboard
                </Link>
              </div>

              <div className="flex items-center gap-3">
                {/* {!isMobile && (
                  // <div className="flex items-center gap-2">
                  //   <Link to="/profile" className="text-sm font-medium hover:underline">
                  //     {username}
                  //   </Link>
                  //   <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                  //     {tier} (Score: {score})
                  //   </span>
                  // </div>
                )} */}
                <MobileNav />
                {/* {!isMobile && <NotificationsPopover />} */}
                <UserProfile />
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleLogout}
                  className="hover:bg-red-50 hover:text-red-600"
                >
                  Logout
                </Button>
              </div>
            </>
          )}

          {!isAuthenticated && (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/signup">Sign Up</Link>
              </Button>
            </div>
          )}
        </div>
      </nav>
    </TooltipProvider>
  );
};

export default Navbar;