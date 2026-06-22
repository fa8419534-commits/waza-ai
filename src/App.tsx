import { useState } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth.tsx';
import { ThemeProvider } from './hooks/useTheme.tsx';
import { LanguageProvider } from './hooks/useLanguage.tsx';
import { ToastProvider } from './components/Toast.tsx';
import { LandingPage } from './components/LandingPage.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { Dashboard } from './components/Dashboard.tsx';

function AppContent() {
  const { user, loading } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-whatsapp-dark flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-whatsapp-green/10 flex items-center justify-center animate-pulse">
            <svg viewBox="0 0 40 40" className="w-10 h-10">
              <path
                d="M8 6C8 4.89543 8.89543 4 10 4H30C31.1046 4 32 4.89543 32 6V24C32 25.1046 31.1046 26 30 26H12L6 32V8C6 6.89543 6.89543 6 8 6Z"
                className="fill-whatsapp-green"
              />
              <circle cx="14" cy="14" r="2" className="fill-white" />
              <circle cx="20" cy="14" r="2" className="fill-white" />
              <circle cx="26" cy="14" r="2" className="fill-white" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <LandingPage onGetStarted={() => setShowAuthModal(true)} />
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </>
    );
  }

  return <Dashboard />;
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
