import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Shield, Smartphone } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import type { AppPage } from "../App";

interface OTPVerificationProps {
  onNavigate: (page: AppPage) => void;
}

export function OTPVerification({ onNavigate }: OTPVerificationProps) {
  const { t } = useLanguage();
  const { verifyOTP } = useAuth();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setError("Please enter complete OTP");
      return;
    }

    setIsLoading(true);
    setError("");
    
    try {
      const success = await verifyOTP(otpString);
      if (success) {
        onNavigate("dashboard");
      } else {
        setError("Invalid OTP. Please try again.");
      }
    } catch {
      setError("Verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-slate-50 flex flex-col"
    >
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-slate-200 px-4 py-3"
      >
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            onClick={() => onNavigate("login")}
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="font-bold text-slate-800">{t("verifyOTP")}</h1>
            <p className="text-xs text-slate-500">Two-factor authentication</p>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
            className="text-center mb-8"
          >
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto flex items-center justify-center mb-4">
              <Smartphone className="w-10 h-10 text-blue-600" />
            </div>
            <p className="text-slate-600">{t("otpSent")}</p>
            <p className="text-sm text-slate-500 mt-1">+91 XXXXX XXXXX</p>
          </motion.div>

          {/* OTP Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="text-center">
                <CardTitle>{t("enterOTP")}</CardTitle>
                <CardDescription>
                  Enter the 6-digit code sent to your mobile
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* OTP Inputs */}
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <motion.div
                      key={index}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Input
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        className="w-12 h-14 text-center text-xl font-bold border-2 focus:border-orange-500 focus:ring-orange-500"
                      />
                    </motion.div>
                  ))}
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-sm text-center"
                  >
                    {error}
                  </motion.p>
                )}

                {/* Timer */}
                <div className="text-center">
                  {canResend ? (
                    <button
                      onClick={handleResend}
                      className="text-orange-600 hover:underline text-sm font-medium"
                    >
                      {t("resendOTP")}
                    </button>
                  ) : (
                    <p className="text-sm text-slate-500">
                      Resend OTP in <span className="font-bold">{timer}s</span>
                    </p>
                  )}
                </div>

                {/* Verify Button */}
                <Button
                  onClick={handleVerify}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                  disabled={isLoading || otp.join("").length !== 6}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      >
                        ⏳
                      </motion.span>
                      {t("verifying")}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      {t("verify")}
                    </span>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 bg-green-50 rounded-lg p-4 border border-green-200"
          >
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-800">Security Notice</p>
                <p className="text-xs text-green-600 mt-1">
                  Never share your OTP with anyone. Election Commission officials will never ask for your OTP.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}