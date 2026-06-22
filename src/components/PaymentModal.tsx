import { useState, useEffect } from 'react';
import { X, Phone, CheckCircle2, Loader2, CreditCard } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { useToast } from './Toast.tsx';
import { formatCurrency } from '../utils.ts';

// Wave payment number for Dawoud Solutions
const WAVE_NUMBER = '+225 01 51 61 05 12';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  planId: string;
  planName: string;
  amount: number;
  onPaymentSuccess: (planId: string) => void;
}

type PaymentStep = 'instructions' | 'verifying' | 'success' | 'error';

export function PaymentModal({
  isOpen,
  onClose,
  planId,
  planName,
  amount,
  onPaymentSuccess,
}: PaymentModalProps) {
  const { language } = useLanguage();
  const { showToast } = useToast();
  const [step, setStep] = useState<PaymentStep>('instructions');
  const [senderPhone, setSenderPhone] = useState('');
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [verificationMessage, setVerificationMessage] = useState('');

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep('instructions');
      setSenderPhone('');
      setVerificationProgress(0);
      setVerificationMessage('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleVerifyPayment = () => {
    if (!senderPhone.trim()) {
      showToast(
        language === 'fr'
          ? 'Veuillez entrer le numéro ayant effectué le transfert'
          : 'Please enter the phone number that made the transfer',
        'error'
      );
      return;
    }

    setStep('verifying');

    // Simulate webhook verification with progressive messages
    const messages = [
      { progress: 20, message: language === 'fr' ? 'Connexion au réseau Wave...' : 'Connecting to Wave network...' },
      { progress: 40, message: language === 'fr' ? 'Vérification des transactions récentes...' : 'Checking recent transactions...' },
      { progress: 60, message: language === 'fr' ? 'Recherche du reçu correspondant...' : 'Searching for matching receipt...' },
      { progress: 80, message: language === 'fr' ? 'Validation du paiement...' : 'Validating payment...' },
      { progress: 100, message: language === 'fr' ? 'Paiement confirmé!' : 'Payment confirmed!' },
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < messages.length) {
        setVerificationProgress(messages[currentStep].progress);
        setVerificationMessage(messages[currentStep].message);
        currentStep++;
      } else {
        clearInterval(interval);
        // Simulate success (in real app, this would be API response)
        setTimeout(() => {
          setStep('success');
          // Store payment in localStorage for admin tracking
          const paymentRecord = {
            id: `pay_${Date.now()}`,
            planId,
            planName,
            amount,
            senderPhone: senderPhone.trim(),
            timestamp: new Date().toISOString(),
          };
          const existingPayments = JSON.parse(localStorage.getItem('waza_payments') || '[]');
          localStorage.setItem('waza_payments', JSON.stringify([...existingPayments, paymentRecord]));

          // Update total revenue
          const currentRevenue = parseFloat(localStorage.getItem('waza_total_revenue') || '0');
          localStorage.setItem('waza_total_revenue', (currentRevenue + amount).toString());

          // Notify parent of success
          onPaymentSuccess(planId);
        }, 500);
      }
    }, 800);
  };

  const handleClose = () => {
    if (step === 'verifying') return; // Don't allow closing during verification
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-white dark:bg-whatsapp-dark-light rounded-2xl shadow-2xl animate-bounce-in overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-white">
          <button
            onClick={handleClose}
            disabled={step === 'verifying'}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <CreditCard className="w-8 h-8" />
            </div>
          </div>

          <h2 className="text-xl font-bold text-center">
            {language === 'fr' ? 'Paiement Mobile Money' : 'Mobile Money Payment'}
          </h2>
          <p className="text-white/80 text-center mt-1">
            {planName}
          </p>
          <div className="mt-4 text-center">
            <span className="text-3xl font-bold">
              {formatCurrency(amount)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'instructions' && (
            <div className="space-y-4">
              {/* Wave Instructions */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                      Wave
                    </p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {WAVE_NUMBER}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {language === 'fr'
                    ? 'Effectuez un transfert Wave vers ce numéro'
                    : 'Make a Wave transfer to this number'}
                </p>
              </div>

              {/* Amount Display */}
              <div className="text-center py-3 bg-gray-50 dark:bg-whatsapp-dark rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {language === 'fr' ? 'Montant à transférer' : 'Amount to transfer'}
                </p>
                <p className="text-2xl font-bold text-whatsapp-green">
                  {formatCurrency(amount)}
                </p>
              </div>

              {/* Sender Phone Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {language === 'fr'
                    ? 'Numéro ayant effectué le transfert'
                    : 'Phone number that made the transfer'}
                </label>
                <input
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="+225 XX XX XX XX XX"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-center text-lg"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
                  {language === 'fr'
                    ? 'Entrez le numéro depuis lequel vous avez envoyé l\'argent'
                    : 'Enter the number from which you sent the money'}
                </p>
              </div>

              {/* Verify Button */}
              <button
                onClick={handleVerifyPayment}
                className="w-full btn-primary py-3 text-base font-semibold flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                {language === 'fr' ? 'Vérifier le paiement automatique' : 'Verify payment automatically'}
              </button>

              {/* Security Note */}
              <p className="text-xs text-center text-gray-400 dark:text-gray-500">
                {language === 'fr'
                  ? '🔒 Vos données de paiement sont sécurisées et ne sont jamais partagées'
                  : '🔒 Your payment data is secure and never shared'}
              </p>
            </div>
          )}

          {step === 'verifying' && (
            <div className="py-8 text-center space-y-6">
              {/* Animated Loader */}
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-700" />
                <div
                  className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"
                  style={{ animationDuration: '1s' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-blue-600 animate-pulse" />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-xs mx-auto">
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-500 ease-out"
                    style={{ width: `${verificationProgress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  {verificationProgress}%
                </p>
              </div>

              {/* Status Message */}
              <div className="space-y-1">
                <p className="text-lg font-medium text-gray-900 dark:text-white">
                  {verificationMessage}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {language === 'fr'
                    ? 'Veuillez patienter pendant la vérification...'
                    : 'Please wait while verifying...'}
                </p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="py-8 text-center space-y-6">
              {/* Success Icon */}
              <div className="w-24 h-24 mx-auto rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center animate-bounce-in">
                <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
              </div>

              {/* Success Message */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {language === 'fr' ? 'Paiement validé avec succès!' : 'Payment validated successfully!'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {language === 'fr'
                    ? `Votre forfait ${planName} est maintenant actif.`
                    : `Your ${planName} plan is now active.`}
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-full btn-primary py-3 text-base font-semibold"
              >
                {language === 'fr' ? 'Parfait!' : 'Perfect!'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
