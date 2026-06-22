import { Sun, Moon, Globe } from 'lucide-react';
import { useTheme } from '../hooks/useTheme.tsx';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { WazaLogo } from './WazaLogo.tsx';
import { useAuth } from '../hooks/useAuth.tsx';

interface HeaderProps {
  showAuth?: boolean;
  onAuthClick?: () => void;
}

export function Header({ showAuth = true, onAuthClick }: HeaderProps) {
  const { darkMode, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const currentLanguageLabel = language === 'fr' ? 'FR' : 'EN';
  const nextLanguageLabel = language === 'fr' ? 'EN' : 'FR';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-whatsapp-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-whatsapp-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <WazaLogo />

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
              aria-label={`Switch language. Current: ${currentLanguageLabel}. Next: ${nextLanguageLabel}`}
              title={`Switch language (${nextLanguageLabel})`}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">{currentLanguageLabel}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {showAuth && (
              <button
                onClick={onAuthClick}
                className="btn-primary text-sm"
              >
                {t('getStarted')}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export function DashboardHeader() {
  const { darkMode, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const { user, signOut } = useAuth();
  const currentLanguageLabel = language === 'fr' ? 'FR' : 'EN';
  const nextLanguageLabel = language === 'fr' ? 'EN' : 'FR';
  const planLabel = user?.subscriptionPlan
    ? `${user.subscriptionPlan.charAt(0).toUpperCase()}${user.subscriptionPlan.slice(1)}`
    : 'Guest';

  return (
    <header className="bg-white dark:bg-whatsapp-dark border-b border-gray-100 dark:border-whatsapp-dark-border px-4 sm:px-6">
      <div className="flex items-center justify-between h-16">
        <WazaLogo />

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            aria-label={`Switch language. Current: ${currentLanguageLabel}. Next: ${nextLanguageLabel}`}
            title={`Switch language (${nextLanguageLabel})`}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">{currentLanguageLabel}</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-whatsapp-dark-border">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[150px]">
                {user?.shopName}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {planLabel}
              </span>
            </div>
            <button
              onClick={signOut}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
              aria-label="Sign out"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
