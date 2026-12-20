import { createContext, useContext, useState, useEffect } from "react";
import { dummyUsers } from "../data/users";

const AuthContext = createContext(null);

const STORAGE_KEY = "maxhire_auth";

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeUser(u) {
  // Never persist password in session state
  const { password: _pw, ...rest } = u;
  return rest;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStored());

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const login = ({ email, password, role }) => {
    const normalized = email.trim().toLowerCase();
    const match = dummyUsers.find(
      (u) => u.email.toLowerCase() === normalized && u.password === password
    );
    if (!match) {
      return { ok: false, error: "Invalid email or password." };
    }
    // If user picked a role tab that doesn't match the account, guide them.
    if (role && match.role !== role) {
      return {
        ok: false,
        error: `This account is registered as a ${match.role}. Please switch to the ${match.role === "recruiter" ? "Recruiter" : "Candidate"} tab.`,
      };
    }
    const next = safeUser(match);
    setUser(next);
    return { ok: true, user: next };
  };

  const register = (payload) => {
    const normalized = payload.email.trim().toLowerCase();
    const exists = dummyUsers.find((u) => u.email.toLowerCase() === normalized);
    if (exists) {
      return { ok: false, error: "An account with this email already exists. Please sign in." };
    }
    // Frontend-only demo: accept registration as a local session (not persisted to users.js)
    const next = {
      id: `local-${Date.now()}`,
      email: normalized,
      role: payload.role,
      name: payload.name,
      phone: payload.phone || "",
      company: payload.company || "",
      location: "India",
      title: payload.role === "recruiter" ? "Recruiter" : "Candidate",
      isLocalDemo: true,
    };
    setUser(next);
    return { ok: true, user: next };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, dummyUsers }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
