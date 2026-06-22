import { useState } from 'react';
import { MessageCircle, Zap, BarChart3, Globe2, Shield, Smartphone, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { Header } from './Header.tsx';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const { t, language } = useLanguage();
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy'>('terms');

  const features = [
    {
      icon: MessageCircle,
      titleKey: 'featureAutoConversations',
      descKey: 'featureAutoConversationsDesc',
    },
    {
      icon: Zap,
      titleKey: 'featureConversationalAI',
      descKey: 'featureConversationalAIDesc',
    },
    {
      icon: BarChart3,
      titleKey: 'featureDashboard',
      descKey: 'featureDashboardDesc',
    },
    {
      icon: Globe2,
      titleKey: 'featureOmnichannel',
      descKey: 'featureOmnichannelDesc',
    },
    {
      icon: Shield,
      titleKey: 'featureSecure',
      descKey: 'featureSecureDesc',
    },
    {
      icon: Smartphone,
      titleKey: 'featureMobileFirst',
      descKey: 'featureMobileFirstDesc',
    },
  ];

  const testimonials = [
    {
      nameKey: 'testimonial1Name',
      shopKey: 'testimonial1Shop',
      textKey: 'testimonial1Text',
      rating: 5,
    },
    {
      nameKey: 'testimonial2Name',
      shopKey: 'testimonial2Shop',
      textKey: 'testimonial2Text',
      rating: 5,
    },
    {
      nameKey: 'testimonial3Name',
      shopKey: 'testimonial3Shop',
      textKey: 'testimonial3Text',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-whatsapp-dark">
      <Header showAuth={true} onAuthClick={onGetStarted} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-whatsapp-green/10 text-whatsapp-green text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              {t('poweredByAI')}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {t('heroTitle')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={onGetStarted} className="btn-primary flex items-center gap-2 text-base px-8 py-3">
                {t('getStarted')}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button
                onClick={() => document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary flex items-center gap-2"
              >
                {t('learnMore')}
              </button>
            </div>
          </div>

          {/* Hero Image/Preview */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-whatsapp-dark to-transparent z-10 pointer-events-none" />
            <div className="bg-gray-100 dark:bg-whatsapp-dark-light rounded-2xl border border-gray-200 dark:border-whatsapp-dark-border shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 dark:bg-whatsapp-dark-border border-b border-gray-200 dark:border-whatsapp-dark-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 text-center text-sm text-gray-500 dark:text-gray-400">
                  app.waza.ai
                </div>
              </div>
              <div className="p-8 h-[400px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-whatsapp-green/10 flex items-center justify-center">
                    <MessageCircle className="w-10 h-10 text-whatsapp-green" />
                  </div>
                  <p className="text-gray-500 dark:text-gray-400">
                    {t('signInToSee')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-whatsapp-dark-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('powerfulFeatures')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t('everythingNeeded')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-whatsapp-dark rounded-xl p-6 border border-gray-100 dark:border-whatsapp-dark-border shadow-sm hover:shadow-lg transition-shadow animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-whatsapp-green/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-whatsapp-green" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t(feature.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('whatCustomersSay')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-whatsapp-dark-light rounded-xl p-6 border border-gray-100 dark:border-whatsapp-dark-border"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  "{t(testimonial.textKey)}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-whatsapp-dark-border flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                      {t(testimonial.nameKey).charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{t(testimonial.nameKey)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t(testimonial.shopKey)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="pricing-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-whatsapp-green">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('readyToBoost')}
          </h2>
          <p className="text-lg text-white/90 mb-8">
            {t('startFreeToday')}
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-whatsapp-green font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {t('getStarted')}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 dark:bg-whatsapp-dark text-gray-400">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-lg">Waza</span>
              <span className="text-whatsapp-green font-medium">AI</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <button
                onClick={() => {
                  setLegalModalType('terms');
                  setShowLegalModal(true);
                }}
                className="hover:text-white transition-colors"
              >
                {t('termsOfService')}
              </button>
              <button
                onClick={() => {
                  setLegalModalType('privacy');
                  setShowLegalModal(true);
                }}
                className="hover:text-white transition-colors"
              >
                {t('privacyPolicy')}
              </button>
            </div>
            <p className="text-sm">
              © 2026 Waza AI. {t('allRightsReserved')}
            </p>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {showLegalModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[80vh] bg-white dark:bg-whatsapp-dark-light rounded-2xl shadow-2xl animate-bounce-in overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-whatsapp-dark-border">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {legalModalType === 'terms'
                  ? (language === 'fr' ? 'Conditions d\'utilisation' : 'Terms of Service')
                  : (language === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy')}
              </h3>
              <button
                onClick={() => setShowLegalModal(false)}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {legalModalType === 'terms' ? (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <h4 className="text-gray-900 dark:text-white">
                    {language === 'fr' ? '1. Acceptation des conditions' : '1. Acceptance of Terms'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'fr'
                      ? 'En utilisant Waza AI, vous acceptez ces conditions d\'utilisation. Si vous n\'acceptez pas ces conditions, veuillez ne pas utiliser notre service.'
                      : 'By using Waza AI, you agree to these terms of service. If you do not agree to these terms, please do not use our service.'}
                  </p>
                  <h4 className="text-gray-900 dark:text-white mt-4">
                    {language === 'fr' ? '2. Description du service' : '2. Service Description'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'fr'
                      ? 'Waza AI est une plateforme d\'automatisation des ventes WhatsApp et de génération de contenu marketing par intelligence artificielle. Nous nous réservons le droit de modifier ou d\'interrompre le service à tout moment.'
                      : 'Waza AI is a WhatsApp sales automation platform and AI-powered marketing content generator. We reserve the right to modify or discontinue the service at any time.'}
                  </p>
                  <h4 className="text-gray-900 dark:text-white mt-4">
                    {language === 'fr' ? '3. Responsabilités de l\'utilisateur' : '3. User Responsibilities'}
                  </h4>
                  <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300">
                    <li>{language === 'fr' ? 'Utiliser le service de manière légale et éthique' : 'Use the service legally and ethically'}</li>
                    <li>{language === 'fr' ? 'Respecter les politiques de WhatsApp et des autres plateformes' : 'Respect WhatsApp and other platform policies'}</li>
                    <li>{language === 'fr' ? 'Ne pas envoyer de spam ou de contenu abusif' : 'Do not send spam or abusive content'}</li>
                    <li>{language === 'fr' ? 'Maintenir la confidentialité de vos identifiants' : 'Keep your credentials confidential'}</li>
                  </ul>
                  <h4 className="text-gray-900 dark:text-white mt-4">
                    {language === 'fr' ? '4. Limitation de responsabilité' : '4. Limitation of Liability'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'fr'
                      ? 'Waza AI n\'est pas responsable des dommages indirects, accessoires ou consécutifs liés à l\'utilisation du service. Notre responsabilité totale ne peut excéder le montant que vous avez payé au cours des 12 derniers mois.'
                      : 'Waza AI is not responsible for indirect, incidental, or consequential damages related to the use of the service. Our total liability cannot exceed the amount you paid in the last 12 months.'}
                  </p>
                </div>
              ) : (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <h4 className="text-gray-900 dark:text-white">
                    {language === 'fr' ? '1. Collecte des données' : '1. Data Collection'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'fr'
                      ? 'Nous collectons votre nom, adresse email, nom de boutique, et les données de vos conversations clienti pour fournir nos services. Nous collectons également des informations sur votre utilisation de la plateforme.'
                      : 'We collect your name, email address, shop name, and customer conversation data to provide our services. We also collect information about your use of the platform.'}
                  </p>
                  <h4 className="text-gray-900 dark:text-white mt-4">
                    {language === 'fr' ? '2. Utilisation des données' : '2. Data Usage'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'fr'
                      ? 'Vos données sont utilisées exclusivement pour le fonctionnement de la plateforme, l\'amélioration de nos services, et la communication avec vous. Nous n\'utilisons pas vos données à des fins publicitaires tierces.'
                      : 'Your data is used exclusively for platform functionality, service improvement, and communication with you. We do not use your data for third-party advertising purposes.'}
                  </p>
                  <h4 className="text-gray-900 dark:text-white mt-4">
                    {language === 'fr' ? '3. Sécurité' : '3. Security'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'fr'
                      ? 'Nous appliquons des mesures de sécurité industrielles pour protéger vos données, y compris le chiffrement SSL/TLS, l\'authentification sécurisée, et des audits de sécurité réguliers.'
                      : 'We apply industry-standard security measures to protect your data, including SSL/TLS encryption, secure authentication, and regular security audits.'}
                  </p>
                  <h4 className="text-gray-900 dark:text-white mt-4">
                    {language === 'fr' ? '4. Partage des données' : '4. Data Sharing'}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'fr'
                      ? 'Nous ne vendons jamais vos données à des tiers. Nous pouvons partager vos données uniquement si cela est nécessaire pour fournir le service (ex: API WhatsApp) ou si la loi l\'exige.'
                      : 'We never sell your data to third parties. We may share your data only if necessary to provide the service (e.g., WhatsApp API) or if required by law.'}
                  </p>
                  <h4 className="text-gray-900 dark:text-white mt-4">
                    {language === 'fr' ? '5. Vos droits' : '5. Your Rights'}
                  </h4>
                  <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300">
                    <li>{language === 'fr' ? 'Accès à vos données personnelles' : 'Access to your personal data'}</li>
                    <li>{language === 'fr' ? 'Correction des données inexactes' : 'Correction of inaccurate data'}</li>
                    <li>{language === 'fr' ? 'Suppression de vos données' : 'Deletion of your data'}</li>
                    <li>{language === 'fr' ? 'Portabilité des données' : 'Data portability'}</li>
                  </ul>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-100 dark:border-whatsapp-dark-border">
              <button
                onClick={() => setShowLegalModal(false)}
                className="btn-secondary w-full"
              >
                {language === 'fr' ? 'Fermer' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
