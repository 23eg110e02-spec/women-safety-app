import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Users, Clock, Heart } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { LanguageSelector } from "../components/LanguageSelector";
import { validateAadhaar } from "../utils/votingUtils";
import type { AppPage } from "../App";

interface LoginPageProps {
  onNavigate: (page: AppPage) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const { t } = useLanguage();
  const { login } = useAuth();
  const [aadhaar, setAadhaar] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const formatAadhaar = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 12);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    return parts.join(" ");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    const cleanedAadhaar = aadhaar.replace(/\s/g, "");
    if (!validateAadhaar(cleanedAadhaar)) {
      setError(t("enterValidAadhaar"));
      return;
    }

    setIsLoading(true);
    try {
      const success = await login(cleanedAadhaar);
      if (success) {
        onNavigate("otp");
      }
    } catch {
      setError(t("authFailed"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-slate-50"
    >
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-slate-200 px-4 py-3"
      >
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🗳️</span>
            </div>
            <div>
              <h1 className="font-bold text-slate-800">{t("appTitle")}</h1>
              <p className="text-xs text-slate-500">Election Commission of India</p>
            </div>
          </div>
          <LanguageSelector />
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="px-4 py-6">
        <div className="max-w-md mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-6"
          >
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs mb-4">
              <Shield className="w-3 h-3" />
              Secure & Encrypted
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              {t("secureVoting")}
            </h2>
            <p className="text-slate-600 text-sm">
              Vote securely from anywhere in India
            </p>
          </motion.div>

          {/* Login Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">{t("aadhaarNumber")}</CardTitle>
                <CardDescription>{t("enterAadhaar")}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="aadhaar">Aadhaar Number</Label>
                    <Input
                      id="aadhaar"
                      type="text"
                      placeholder="XXXX XXXX XXXX"
                      value={aadhaar}
                      onChange={(e) => setAadhaar(formatAadhaar(e.target.value))}
                      className="text-center text-lg tracking-wider font-mono"
                      maxLength={14}
                    />
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm"
                      >
                        {error}
                      </motion.p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                    disabled={isLoading || aadhaar.replace(/\s/g, "").length !== 12}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1 }}
                        >
                          ⏳
                        </motion.span>
                        {t("sending")}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        {t("sendOTP")}
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 grid grid-cols-3 gap-3"
          >
            <div className="bg-white rounded-lg p-3 text-center border border-slate-200">
              <Shield className="w-5 h-5 mx-auto mb-1 text-blue-500" />
              <p className="text-xs text-slate-600">Secure</p>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border border-slate-200">
              <Users className="w-5 h-5 mx-auto mb-1 text-green-500" />
              <p className="text-xs text-slate-600">Verified</p>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border border-slate-200">
              <Clock className="w-5 h-5 mx-auto mb-1 text-orange-500" />
              <p className="text-xs text-slate-600">Fast</p>
            </div>
          </motion.div>

          {/* Admin Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <button
              onClick={() => onNavigate("admin")}
              className="text-sm text-slate-500 hover:text-slate-700 underline"
            >
              Admin Dashboard →
            </button>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-center gap-2 text-xs text-slate-500">
          <Heart className="w-3 h-3 text-red-500" />
          <span>Made with ❤️ for India</span>
        </div>
      </footer>
    </motion.div>
  );
}