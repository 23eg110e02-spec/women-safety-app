import { createContext, useContext, useState, ReactNode } from "react";
import type { VoterInfo } from "../types";

interface AuthContextType {
  voterInfo: VoterInfo | null;
  login: (aadhaar: string) => Promise<boolean>;
  verifyOTP: (otp: string) => Promise<boolean>;
  logout: () => void;
  markVoted: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [voterInfo, setVoterInfo] = useState<VoterInfo | null>(null);

  const login = async (aadhaar: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock voter data
    const mockVoter: VoterInfo = {
      id: "VOTER-" + Date.now(),
      name: "Voter Name",
      aadhaar: aadhaar,
      age: 28,
      constituency: "New Delhi",
      hasVoted: false,
      isEligible: true,
    };
    
    setVoterInfo(mockVoter);
    return true;
  };

  const verifyOTP = async (otp: string): Promise<boolean> => {
    // Simulate OTP verification
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Accept any 6-digit OTP for demo
    if (otp.length === 6) {
      return true;
    }
    return false;
  };

  const logout = () => {
    setVoterInfo(null);
  };

  const markVoted = () => {
    if (voterInfo) {
      setVoterInfo({ ...voterInfo, hasVoted: true });
    }
  };

  return (
    <AuthContext.Provider value={{ voterInfo, login, verifyOTP, logout, markVoted }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}