import { motion } from "framer-motion";
import { Vote, Shield, CheckCircle, Clock, MapPin, AlertCircle, LogOut } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import type { AppPage } from "../App";

interface VoterDashboardProps {
  onNavigate: (page: AppPage) => void;
}

export function VoterDashboard({ onNavigate }: VoterDashboardProps) {
  const { t } = useLanguage();
  const { voterInfo, logout } = useAuth();

  const handleVote = () => {
    if (voterInfo?.hasVoted) {
      return;
    }
    onNavigate("voting");
  };

  const handleLogout = () => {
    logout();
    onNavigate("login");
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
        className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-6"
      >
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-bold text-lg">{t("appTitle")}</h1>
              <p className="text-orange-100 text-sm">{t("welcome")}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-orange-400 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
          
          {/* Voter Info Card */}
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl">
                👤
              </div>
              <div>
                <h2 className="font-bold text-lg">{voterInfo?.name || "Voter"}</h2>
                <p className="text-orange-100 text-sm flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {voterInfo?.constituency || "New Delhi"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="px-4 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Eligibility Status */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-slate-200 shadow-md overflow-hidden">
              <div className="bg-green-50 px-4 py-2 border-b border-green-100">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-700">
                    {t("eligibleToVote")}
                  </span>
                </div>
              </div>
              <CardContent className="pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-blue-500" />
                    <div>
                      <p className="text-xs text-slate-500">Aadhaar</p>
                      <p className="text-sm font-medium">Verified ✓</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-green-500" />
                    <div>
                      <p className="text-xs text-slate-500">{t("ageRequirement")}</p>
                      <p className="text-sm font-medium">{voterInfo?.age || 28} years</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Voting Status */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className={`border-slate-200 shadow-md ${voterInfo?.hasVoted ? 'bg-green-50' : ''}`}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  {voterInfo?.hasVoted ? (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      {t("completed")}
                    </>
                  ) : (
                    <>
                      <Vote className="w-5 h-5 text-orange-500" />
                      {t("votingStatus")}
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {voterInfo?.hasVoted ? (
                  <div className="text-center py-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring" }}
                      className="text-4xl mb-2"
                    >
                      ✅
                    </motion.div>
                    <p className="text-green-700 font-medium">{t("voteSuccess")}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Thank you for participating in democracy
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 bg-orange-50 p-3 rounded-lg border border-orange-200">
                      <AlertCircle className="w-5 h-5 text-orange-500" />
                      <p className="text-sm text-orange-700">
                        You haven't voted yet. Exercise your democratic right!
                      </p>
                    </div>
                    <Button
                      onClick={handleVote}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      <span className="flex items-center gap-2">
                        <Vote className="w-4 h-4" />
                        {t("voteNow")}
                      </span>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Election Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-slate-200 shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{t("electionInfo")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">{t("currentElection")}</span>
                  <span className="text-sm font-medium">Active</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">{t("yourConstituency")}</span>
                  <span className="text-sm font-medium">{voterInfo?.constituency || "New Delhi"}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-slate-600">{t("votingDeadline")}</span>
                  <span className="text-sm font-medium text-red-600">Today 6:00 PM</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-blue-50 rounded-lg p-4 border border-blue-200"
          >
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-800">{t("importantNote")}</p>
                <p className="text-xs text-blue-600 mt-1">{t("noteContent")}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}