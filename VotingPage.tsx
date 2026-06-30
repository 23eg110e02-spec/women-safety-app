import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Shield, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { generateMockCandidates } from "../utils/votingUtils";
import type { AppPage } from "../App";
import type { Candidate } from "../types";

interface VotingPageProps {
  onNavigate: (page: AppPage) => void;
}

export function VotingPage({ onNavigate }: VotingPageProps) {
  const { t } = useLanguage();
  const { markVoted } = useAuth();
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const candidates = generateMockCandidates();

  const handleSelect = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleConfirm = async () => {
    setIsSubmitting(true);
    // Simulate vote submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    markVoted();
    onNavigate("confirmation");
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
        className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-10"
      >
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            onClick={() => onNavigate("dashboard")}
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="font-bold text-slate-800">{t("selectCandidate")}</h1>
            <p className="text-xs text-slate-500">Constituency: New Delhi</p>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="px-4 py-6">
        <div className="max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {!showConfirmation ? (
              <motion.div
                key="selection"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Instructions */}
                <div className="bg-blue-50 rounded-lg p-3 mb-4 border border-blue-200">
                  <p className="text-sm text-blue-700">
                    Select one candidate from the list below. Your vote is secret and secure.
                  </p>
                </div>

                {/* Candidate List */}
                <div className="space-y-3">
                  {candidates.map((candidate, index) => (
                    <motion.div
                      key={candidate.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card
                        className={`cursor-pointer transition-all border-2 ${
                          selectedCandidate?.id === candidate.id
                            ? "border-orange-500 bg-orange-50 shadow-lg"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        onClick={() => handleSelect(candidate)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            {/* Party Symbol */}
                            <div className="w-14 h-14 bg-white rounded-lg border-2 border-slate-200 flex items-center justify-center text-2xl shadow-sm">
                              {candidate.partySymbol}
                            </div>
                            
                            {/* Candidate Info */}
                            <div className="flex-1">
                              <h3 className="font-bold text-slate-800">{candidate.name}</h3>
                              <p className="text-sm text-slate-600">{candidate.party}</p>
                            </div>

                            {/* Selection Indicator */}
                            {selectedCandidate?.id === candidate.id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring" }}
                              >
                                <CheckCircle className="w-6 h-6 text-orange-500" />
                              </motion.div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Confirm Button */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6"
                >
                  <Button
                    onClick={() => setShowConfirmation(true)}
                    disabled={!selectedCandidate}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                  >
                    {t("confirmSelection")}
                  </Button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Card className="border-slate-200 shadow-lg">
                  <CardHeader className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring" }}
                      className="w-16 h-16 bg-orange-100 rounded-full mx-auto flex items-center justify-center mb-4"
                    >
                      <Shield className="w-8 h-8 text-orange-600" />
                    </motion.div>
                    <CardTitle>{t("confirmVote")}</CardTitle>
                    <CardDescription>
                      Please confirm your selection
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Selected Candidate */}
                    <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center text-xl">
                          {selectedCandidate?.partySymbol}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{selectedCandidate?.name}</p>
                          <p className="text-sm text-slate-600">{selectedCandidate?.party}</p>
                        </div>
                      </div>
                    </div>

                    {/* Warning */}
                    <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200">
                      <p className="text-sm text-yellow-700">
                        ⚠️ This action cannot be undone. Please confirm carefully.
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setShowConfirmation(false)}
                        className="flex-1"
                        disabled={isSubmitting}
                      >
                        {t("cancel")}
                      </Button>
                      <Button
                        onClick={handleConfirm}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 1 }}
                            >
                              ⏳
                            </motion.span>
                            Submitting...
                          </span>
                        ) : (
                          t("castVote")
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </motion.div>
  );
}