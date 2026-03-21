import React, { createContext, useContext, useState, useEffect } from "react";

interface VersionContextType {
  isVersion2: boolean;
  setIsVersion2: (value: boolean) => void;
  isAuthenticated: boolean;
  authenticate: (password: string) => boolean;
  logout: () => void;
}

const VersionContext = createContext<VersionContextType | undefined>(undefined);

export function VersionProvider({ children }: { children: React.ReactNode }) {
  const [isVersion2, setIsVersion2] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already authenticated on mount
  useEffect(() => {
    const stored = localStorage.getItem("mix-o-v2-auth");
    if (stored === "true") {
      setIsAuthenticated(true);
      setIsVersion2(true);
    }
  }, []);

  const authenticate = (password: string): boolean => {
    if (password === "Mixo1234") {
      setIsAuthenticated(true);
      setIsVersion2(true);
      localStorage.setItem("mix-o-v2-auth", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsVersion2(false);
    localStorage.removeItem("mix-o-v2-auth");
  };

  return (
    <VersionContext.Provider value={{ isVersion2, setIsVersion2, isAuthenticated, authenticate, logout }}>
      {children}
    </VersionContext.Provider>
  );
}

export function useVersion() {
  const context = useContext(VersionContext);
  if (!context) {
    throw new Error("useVersion must be used within VersionProvider");
  }
  return context;
}
