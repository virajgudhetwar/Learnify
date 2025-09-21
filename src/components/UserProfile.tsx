import { User, LogOut, Gauge, Settings } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuGroup, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

const UserProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userEmail = localStorage.getItem("userEmail");
  
  const getInitials = () => {
    // First try to get the username if available
    const username = localStorage.getItem("username");
    
    if (username) {
      // Handle cases where username might be firstname lastname
      const nameParts = username.trim().split(/\s+/);
      if (nameParts.length >= 2) {
        // First letter of first name + first letter of last name
        return `${nameParts[0][0]}${nameParts[nameParts.length-1][0]}`.toUpperCase();
      }
      // For single-word usernames, take first 2 letters
      return username.substring(0, 2).toUpperCase();
    }
  
    // Fallback to email if username not available
    const email = localStorage.getItem("userEmail");
    if (!email) return "LP"; // Final fallback
  
    const emailParts = email.split('@');
    const namePart = emailParts[0];
    
    // Handle email prefixes like firstname.lastname or firstname_lastname
    const separator = namePart.includes('.') ? '.' : 
                     namePart.includes('_') ? '_' : 
                     null;
    
    if (separator) {
      const nameParts = namePart.split(separator);
      if (nameParts.length >= 2) {
        return `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase();
      }
    }
    
    // For simple email prefixes, take first 2 letters
    return namePart.substring(0, 2).toUpperCase();
  };

  const handleLogout = async () => {
    try {
      // Clear all auth-related items from localStorage
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("username");
      localStorage.removeItem("jwtToken"); // Clear the JWT token
      
      toast({
        title: "Logged out",
        description: "You have been successfully logged out",
      });
      
      navigate("/login");
      window.location.reload(); // Force refresh to ensure all state is cleared
    } catch (error) {
      console.error('Logout error:', error);
      toast({
        title: "Logout failed",
        description: "There was an error during logout",
        variant: "destructive",
      });
    }
  };

  const handleLogin = () => {
    navigate("/login");
  };

  if (!isLoggedIn) {
    return (
      <Button 
        variant="outline" 
        onClick={handleLogin}
        className="ml-2"
      >
        Log in
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary/10 text-primary">{getInitials()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => navigate('/profile')}>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate('/dashboard')}>
            <Gauge className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </DropdownMenuItem>
          {/* <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem> */}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserProfile;