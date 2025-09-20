import { createContext, useContext, useState } from "react";

// Create context
const AuthContext = createContext();

// Hook for easy access
export function useAuth() {
  return useContext(AuthContext);
}

// Provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = not logged in

  // Fake login function (later connect to backend API)
  const login = (role) => {
    setUser({ name: "Test User", role }); // role: "jobseeker" | "employer" | "admin"
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
