import { Rocket, TrendingUp } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.tsx';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { getGreeting } from '../utils.ts';

export function WelcomeBanner() {
  const { user } = useAuth();
  const { language, t } = useLanguage();

  if (!user) return null;

  const greeting = getGreeting(language);
  const firstName = user.fullName?.split(' ')[0] || user.fullName;

  return (
    <div className="bg-gradient-to-r from-whatsapp-green to-whatsapp-green-dark m-4 sm:m-6 rounded-xl p-6 text-white animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold mb-2">
            {greeting} {firstName}!
          </h1>
          <p className="text-white/90">
            {language === 'fr'
              ? `Aujourd'hui est une excellente journée pour propulser « ${user.shopName} » vers le succès!`
              : `Today is a great day to power '${user.shopName}' towards success!`}
          </p>
          <div className="flex items-center gap-2 mt-3 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span className="font-medium">{t('coreValues')}</span>
          </div>
        </div>
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center animate-float">
            <Rocket className="w-8 h-8" />
          </div>
        </div>
      </div>
    </div>
  );
}
