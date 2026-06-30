import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { LoginPage } from "./pages/LoginPage";
import { OTPVerification } from "./pages/OTPVerification";
import { VoterDashboard } from "./pages/VoterDashboard";
import { VotingPage } from "./pages/VotingPage";
import { ConfirmationPage } from "./pages/ConfirmationPage";
import { AdminDashboard } from "./pages/AdminDashboard";

export type AppPage = 'login' | 'otp' | 'dashboard' | 'voting' | 'confirmation' | 'admin';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<AppPage>('login');

  const navigateTo = (page: AppPage) => {
    setCurrentPage(page);
  };

  return (
    <div className="font-sans antialiased">
      <AnimatePresence mode="wait">
        {currentPage === 'login' && (
          <LoginPage key="login" onNavigate={navigateTo} />
        )}
        {currentPage === 'otp' && (
          <OTPVerification key="otp" onNavigate={navigateTo} />
        )}
        {currentPage === 'dashboard' && (
          <VoterDashboard key="dashboard" onNavigate={navigateTo} />
        )}
        {currentPage === 'voting' && (
          <VotingPage key="voting" onNavigate={navigateTo} />
        )}
        {currentPage === 'confirmation' && (
          <ConfirmationPage key="confirmation" onNavigate={navigateTo} />
        )}
        {currentPage === 'admin' && (
          <AdminDashboard key="admin" onNavigate={navigateTo} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}