import { useState } from 'react';
import { X, Eye, EyeOff, Check, Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.tsx';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { WazaLogo } from './WazaLogo.tsx';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [fullName, setFullName] = useState('');
  const [shopName, setShopName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { signUp, signIn } = useAuth();
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'register') {
        if (!agreedToTerms) {
          setError('Please agree to the Terms of Service and Privacy Policy');
          setLoading(false);
          return;
        }
        const result = await signUp(email, password, fullName, shopName);
        if (result.error) {
          setError(result.error.message);
        } else {
          onClose();
        }
      } else {
        const result = await signIn(email, password);
        if (result.error) {
          setError(result.error.message);
        } else {
          onClose();
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const termsContent = {
    fr: {
      title: 'Conditions d\'utilisation et Politique de confidentialité',
      terms: `
CONDITIONS D'UTILISATION

1. Acceptation des conditions
En utilisant Waza AI, vous acceptez ces conditions d'utilisation.

2. Description du service
Waza AI est une plateforme d'automatisation des ventes WhatsApp et de génération de contenu marketing par intelligence artificielle.

3. Responsabilités de l'utilisateur
- Utiliser le service de manière légale et éthique
- Respecter les politiques de WhatsApp et des autres plateformes
- Ne pas envoyer de spam ou de contenu abusif

4. Limitation de responsabilité
Waza AI n'est pas responsable des dommages indirects liés à l'utilisation du service.

POLITIQUE DE CONFIDENTIALITÉ

1. Collecte des données
Nous collectons votre nom, email, et les données de votre boutique pour fournir nos services.

2. Utilisation des données
Vos données sont utilisées exclusivement pour le fonctionnement de la plateforme.

3. Sécurité
Nous appliquons des mesures de sécurité industrielles pour protéger vos données.

4. Partage
Nous ne vendons jamais vos données à des tiers.
      `,
    },
    en: {
      title: 'Terms of Service and Privacy Policy',
      terms: `
TERMS OF SERVICE

1. Acceptance of Terms
By using Waza AI, you agree to these terms of service.

2. Service Description
Waza AI is a WhatsApp sales automation platform and AI-powered marketing content generator.

3. User Responsibilities
- Use the service legally and ethically
- Respect WhatsApp and other platform policies
- Do not send spam or abusive content

4. Limitation of Liability
Waza AI is not responsible for indirect damages related to the use of the service.

PRIVACY POLICY

1. Data Collection
We collect your name, email, and shop data to provide our services.

2. Data Usage
Your data is used exclusively for platform functionality.

3. Security
We apply industry-standard security measures to protect your data.

4. Sharing
We never sell your data to third parties.
      `,
    },
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
        <div className="w-full max-w-md max-h-[85vh] bg-white dark:bg-whatsapp-dark-light rounded-2xl shadow-2xl animate-bounce-in overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-whatsapp-dark-border">
            <WazaLogo />
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {mode === 'register' ? t('register') : t('login')}
            </h2>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            {mode === 'register' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('fullName')}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('shopName')}
                  </label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus"
                    placeholder="Ma Boutique"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('email')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('password')}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-4 py-2.5 pr-10 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setAgreedToTerms(!agreedToTerms)}
                  className={`flex-shrink-0 w-5 h-5 rounded border ${
                    agreedToTerms
                      ? 'bg-whatsapp-green border-whatsapp-green'
                      : 'border-gray-300 dark:border-gray-600'
                  } flex items-center justify-center transition-colors`}
                >
                  {agreedToTerms && <Check className="w-3 h-3 text-white" />}
                </button>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {t('agreeTerms').split(' ').slice(0, 3).join(' ')}{' '}
                  <button
                    type="button"
                    onClick={() => setShowTermsModal(true)}
                    className="text-whatsapp-green hover:underline font-medium"
                  >
                    {t('termsOfService')}
                  </button>{' '}
                  {t('agreeTerms').split(' ').slice(-3).join(' ').replace('Conditions d\'utilisation et la', 'et la').replace('Terms of Service and', 'and')}
                  <button
                    type="button"
                    onClick={() => setShowTermsModal(true)}
                    className="text-whatsapp-green hover:underline font-medium ml-1"
                  >
                    {t('privacyPolicy')}
                  </button>
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t('loading')}
                </>
              ) : mode === 'register' ? (
                t('register')
              ) : (
                t('loginAction')
              )}
            </button>

            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              {mode === 'register' ? (
                <>
                  {t('hasAccount')}{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                    }}
                    className="text-whatsapp-green font-medium hover:underline"
                  >
                    {t('loginAction')}
                  </button>
                </>
              ) : (
                <>
                  {t('noAccount')}{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setError(null);
                    }}
                    className="text-whatsapp-green font-medium hover:underline"
                  >
                    {t('registerAction')}
                  </button>
                </>
              )}
            </p>
          </form>
        </div>
      </div>

      {/* Terms Modal */}
      <TermsModal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
        title={termsContent.fr.title}
        content={termsContent}
      />
    </>
  );
}

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: { fr: { title: string; terms: string }; en: { title: string; terms: string } };
}

function TermsModal({ isOpen, onClose, title, content }: TermsModalProps) {
  const { language } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[80vh] bg-white dark:bg-whatsapp-dark-light rounded-2xl shadow-2xl animate-bounce-in overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-whatsapp-dark-border">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <pre className="whitespace-pre-wrap text-sm text-gray-600 dark:text-gray-300 font-sans">
            {content[language].terms}
          </pre>
        </div>
        <div className="p-6 border-t border-gray-100 dark:border-whatsapp-dark-border">
          <button onClick={onClose} className="btn-secondary w-full">
            {language === 'fr' ? 'Fermer' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
