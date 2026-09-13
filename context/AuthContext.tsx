"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  permissions: string[];
  isAuthenticated: boolean;
  isLoading: boolean;
  hasPermission: (perm: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [permissions, setPermissions] = useState<string[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function verifyUser() {
      try {
        const userStatus = true;
        // Calls the Next.js API Route handler below
        // const res = await fetch("/api/me");

        if (userStatus) {
          // const data = await res.json();
          const data = { name: "Anthony", permissions: ["manage:settings"] };
          // Adjust this depending on your server's payload structure
          setPermissions(data.permissions || []);
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error("Failed to resolve /me endpoint:", err);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    }

    verifyUser();
  }, []);

  const hasPermission = (perm: string) => permissions.includes(perm);

  return (
    <AuthContext.Provider
      value={{ permissions, isAuthenticated, isLoading, hasPermission }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be wrapped in AuthProvider");
  return context;
};
