import React, { createContext, useContext, useEffect, useState } from "react";

type User = {
  username: string;
  name?: string;
};

type AuthContextType = {
  user: User | null;
  signup: (username: string, name?: string, password?: string) => Promise<void>;
  login: (username: string, password?: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LS_USERS_KEY = "ms_users";
const LS_SESSION_KEY = "ms_session";

function readUsers(): Record<string, { password?: string; name?: string }> {
  try {
    return JSON.parse(localStorage.getItem(LS_USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const session = localStorage.getItem(LS_SESSION_KEY);
    if (session) {
      setUser(JSON.parse(session));
    }
  }, []);

  const signup = async (username: string, name?: string, password?: string) => {
    const users = readUsers();
    if (users[username]) throw new Error("Username already exists");
    users[username] = { password, name };
    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
    const u = { username, name };
    localStorage.setItem(LS_SESSION_KEY, JSON.stringify(u));
    setUser(u);
  };

  const login = async (username: string, password?: string) => {
    const users = readUsers();
    const u = users[username];
    if (!u) throw new Error("No such user");
    // simplistic password check
    if (u.password && password !== u.password) throw new Error("Invalid password");
    const sessionUser = { username, name: u.name };
    localStorage.setItem(LS_SESSION_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
  };

  const logout = () => {
    localStorage.removeItem(LS_SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
