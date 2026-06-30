import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Users, Vote, Settings, BarChart3, Shield, 
  Clock, CheckCircle, AlertTriangle, TrendingUp,
  LogOut, ChevronRight
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useLanguage } from "../context/LanguageContext";
import type { AppPage } from "../App";

interface AdminDashboardProps {
  onNavigate: (page: AppPage) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'overview' | 'statistics' | 'results'>('overview');

  const stats = {
    totalVoters: 912847562,
    votesCast: 612847562,
    turnout: 67.2,
    maleVoters: 312456789,
    femaleVoters: 300390773,
    pendingVerifications: 12847,
    activeElections: 5,
  };

  const constituencyResults = [
    { name: "New Delhi", leading: "BJP", votes: 892456, turnout: 72.4 },
    { name: "Mumbai North", leading: "INC", votes: 756234, turnout: 68.9 },
    { name: "Bangalore Central", leading: "BJP", votes: 623456, turnout: 71.2 },
    { name: "Chennai South", leading: "DMK", votes: 534567, turnout: 65.8 },
    { name: "Kolkata West", leading: "TMC", votes: 489234, turnout: 69.5 },
  ];

  const formatNumber = (num: number) => {
    if (num >= 10000000) return (num / 10000000).toFixed(1) + ' Cr';
    if (num >= 100000) return (num / 100000).toFixed(1) + ' L';
    return num.toLocaleString('en-IN');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-slate-100"
    >
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-slate-900 text-white px-4 py-4"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">🗳️</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">{t("adminPanel")}</h1>
              <p className="text-xs text-slate-400">Election Commission of India</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-green-500 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-xs font-medium">LIVE</span>
            </div>
            <button
              onClick={() => onNavigate("login")}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 px-4">
        <div className="max-w-6xl mx-auto flex gap-1">
          {(['overview', 'statistics', 'results'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                activeTab === tab ? 'text-orange-600' : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 py-6">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-100 text-xs">{t("totalVoters")}</p>
                          <p className="text-2xl font-bold mt-1">{formatNumber(stats.totalVoters)}</p>
                        </div>
                        <Users className="w-8 h-8 text-blue-200" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-100 text-xs">{t("votesCast")}</p>
                          <p className="text-2xl font-bold mt-1">{formatNumber(stats.votesCast)}</p>
                        </div>
                        <Vote className="w-8 h-8 text-green-200" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-orange-100 text-xs">{t("turnout")}</p>
                          <p className="text-2xl font-bold mt-1">{stats.turnout}%</p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-orange-200" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-100 text-xs">{t("activeElections")}</p>
                          <p className="text-2xl font-bold mt-1">{stats.activeElections}</p>
                        </div>
                        <Settings className="w-8 h-8 text-purple-200" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* System Status & Security */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-500" />
                      {t("systemStatus")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-sm text-slate-600">Database</span>
                      <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> {t("operational")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-sm text-slate-600">API Gateway</span>
                      <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> {t("operational")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-sm text-slate-600">Encryption Service</span>
                      <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> Active
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-slate-600">{t("lastUpdated")}</span>
                      <span className="text-sm font-medium text-slate-800">
                        {new Date().toLocaleTimeString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-500" />
                      {t("pendingVerifications")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-4">
                      <p className="text-4xl font-bold text-slate-800">{stats.pendingVerifications.toLocaleString()}</p>
                      <p className="text-sm text-slate-500 mt-1">Pending Aadhaar verifications</p>
                    </div>
                    <Button className="w-full" variant="outline">
                      Review Now
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Security Features */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{t("securityFeatures")}</CardTitle>
                  <CardDescription>Active security measures for vote integrity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <Shield className="w-8 h-8 mx-auto text-green-600 mb-2" />
                      <p className="text-sm font-medium text-green-700">{t("endToEndEncryption")}</p>
                      <p className="text-xs text-green-600 mt-1">Active</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <Users className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                      <p className="text-sm font-medium text-blue-700">{t("aadhaarVerified")}</p>
                      <p className="text-xs text-blue-600 mt-1">612M+ verified</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4 text-center">
                      <BarChart3 className="w-8 h-8 mx-auto text-purple-600 mb-2" />
                      <p className="text-sm font-medium text-purple-700">{t("biometricAuth")}</p>
                      <p className="text-xs text-purple-600 mt-1">Enabled</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4 text-center">
                      <Clock className="w-8 h-8 mx-auto text-orange-600 mb-2" />
                      <p className="text-sm font-medium text-orange-700">{t("auditTrail")}</p>
                      <p className="text-xs text-orange-600 mt-1">Recording</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === 'statistics' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Gender Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Gender-wise Voting Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Male Voters</span>
                        <span className="font-medium">{formatNumber(stats.maleVoters)}</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '51%' }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-blue-500 rounded-full"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Female Voters</span>
                        <span className="font-medium">{formatNumber(stats.femaleVoters)}</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '49%' }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className="h-full bg-pink-500 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Real-time Stats */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Votes per Minute</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-6">
                      <motion.p
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        className="text-5xl font-bold text-green-600"
                      >
                        12,847
                      </motion.p>
                      <p className="text-sm text-slate-500 mt-2">Current rate</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Peak Hour</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-6">
                      <p className="text-5xl font-bold text-orange-600">11 AM</p>
                      <p className="text-sm text-slate-500 mt-2">Highest voting activity</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === 'results' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{t("constituencyWise")}</CardTitle>
                  <CardDescription>Live results from major constituencies</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {constituencyResults.map((result, index) => (
                      <motion.div
                        key={result.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center font-bold text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-slate-800">{result.name}</p>
                            <p className="text-sm text-slate-500">{t("leading")}: {result.leading}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-slate-800">{formatNumber(result.votes)}</p>
                          <p className="text-sm text-green-600">{result.turnout}% turnout</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </motion.div>
  );
}