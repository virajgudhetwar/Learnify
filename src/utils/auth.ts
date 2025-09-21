// src/utils/auth.ts
export const isAuthenticated = () => {
    return !!localStorage.getItem("jwtToken");
  };
  
  export const getAuthToken = () => {
    return localStorage.getItem("jwtToken");
  };
  
  export const logout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("username");
    // Remove other user-related items
    window.location.href = "/login";
  };