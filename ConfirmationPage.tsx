import { motion } from "framer-motion";
import { CheckCircle, Shield, Home, Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import type { AppPage } from "../App";

interface ConfirmationPageProps {
  onNavigate: (page: AppPage) => void;
}

export function ConfirmationPage({ onNavigate }: ConfirmationPageProps) {
  const { t } = useLanguage();
  const { logout } = useAuth();

  const voteId = `VOTE-${Date.now().toString(36).toUpperCase()}`;

  const handleHome = () => {
    logout();
    onNavigate("login");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col"
    >
      {/* Main Content */}
      <main className="flex-1 px-4 py-12">
        <div className="max-w-md mx-auto text-center">
          {/* Success Animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="mb-8"
          >
            <div className="w-32 h-32 bg-green-100 rounded-full mx-auto flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.4 }}
              >
                <CheckCircle className="w-16 h-16 text-green-600" />
              </motion.div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-3xl font-bold text-green-700 mb-2">
              {t("thankYou")}
            </h1>
            <p className="text-slate-600">{t("voteSuccess")}</p>
          </motion.div>

          {/* Vote Receipt */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <Card className="border-green-200 shadow-lg overflow-hidden">
              <div className="bg-green-600 text-white px-4 py-2">
                <p className="text-sm font-medium">Vote Receipt</p>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600">{t("voteId")}</span>
                    <span className="text-sm font-mono font-bold text-slate-800">{voteId}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600">Status</span>
                    <span className="text-sm font-medium text-green-600">Confirmed ✓</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-slate-600">Timestamp</span>
                    <span className="text-sm font-medium text-slate-800">
                      {new Date().toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Download Button */}
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => alert("Receipt downloaded!")}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Receipt
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200"
          >
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-left">
                <p className="text-sm font-medium text-blue-800">Your vote is secure</p>
                <p className="text-xs text-blue-600 mt-1">
                  Your vote has been encrypted and stored securely. The receipt does not reveal who you voted for.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Home Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-8"
          >
            <Button
              onClick={handleHome}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white"
            >
              <Home className="w-4 h-4 mr-2" />
              {t("backToLogin")}
            </Button>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}