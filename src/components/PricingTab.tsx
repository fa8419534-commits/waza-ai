import { useState } from 'react';
import { AlertTriangle, Check, PenTool, Gift, Info } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.tsx';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { subscriptionPlans } from '../translations.ts';
import { formatCurrency } from '../utils.ts';
import { useToast } from './Toast.tsx';
import { PaymentModal } from './PaymentModal.tsx';

interface PricingTabProps {
  onUpgrade?: () => void;
}

export function PricingTab({ onUpgrade }: PricingTabProps) {
  const { user, updatePlan } = useAuth();
  const { t, language } = useLanguage();
  const { showToast } = useToast();

  const currentPlan = user?.subscriptionPlan || 'starter';
  const currentCount = user?.conversationCount || 0;
  const currentLimit = user?.conversationLimit || 1000;
  const isWazaPlume = currentPlan === 'plume';
  const isDecouverte = currentPlan === 'decouverte';
  const usagePercentage = currentPlan === 'plume' || currentPlan === 'decouverte' ? 0 : Math.min(100, (currentCount / currentLimit) * 100);
  const isLimitReached = !isWazaPlume && !isDecouverte && currentCount >= currentLimit;

  // Payment modal state
  const [paymentModal, setPaymentModal] = useState<{
    isOpen: boolean;
    planId: string;
    planName: string;
    amount: number;
  }>({ isOpen: false, planId: '', planName: '', amount: 0 });

  const planLabels: Record<string, string> = {
    decouverte: language === 'fr' ? 'Waza Découverte' : 'Waza Discovery',
    plume: 'Waza Plume',
    starter: language === 'fr' ? 'Starter (Démarreur)' : 'Starter',
    pro: 'Pro',
    premium: 'Premium',
    artillerie: language === 'fr' ? 'Artillerie Lourde' : 'Heavy Artillery',
  };

  const handleUpgrade = (planId: string) => {
    const plan = subscriptionPlans.find(p => p.id === planId);
    if (!plan) return;

    // Free plans don't need payment
    if (plan.price === 0) {
      updatePlan?.(planId);
      showToast(language === 'fr' ? `Forfait ${planLabels[planId]} activé!` : `${planLabels[planId]} plan activated!`, 'success');
      return;
    }

    // Open payment modal for paid plans
    setPaymentModal({
      isOpen: true,
      planId,
      planName: planLabels[planId],
      amount: plan.price,
    });
  };

  const handlePaymentSuccess = (planId: string) => {
    updatePlan?.(planId);
    showToast(language === 'fr' ? `Forfait ${planLabels[planId]} activé!` : `${planLabels[planId]} plan activated!`, 'success');
    onUpgrade?.();
    setPaymentModal(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="space-y-6">
      {/* Usage Alert */}
      {isLimitReached && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-xl p-4 animate-slide-up">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-800 dark:text-red-300">
                {t('limitReached')}
              </h3>
              <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                {language === 'fr'
                  ? 'Vous avez atteint la limite de conversations Meta. Mettez à niveau ou ajoutez des fonds Meta.'
                  : 'You have reached the Meta conversation limit. Upgrade your plan or add Meta funds.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Current Usage - Hide for Waza Plume */}
      {!isWazaPlume && !isDecouverte && (
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {t('currentUsage')}
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                {currentCount} / {currentLimit} {t('conversationsUsed')}
              </span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {Math.round(usagePercentage)}%
              </span>
            </div>
            <div className="w-full h-3 bg-gray-100 dark:bg-whatsapp-dark rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  usagePercentage >= 100
                    ? 'bg-red-500'
                    : usagePercentage >= 80
                    ? 'bg-amber-500'
                    : 'bg-whatsapp-green'
                }`}
                style={{ width: `${usagePercentage}%` }}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {t('currentPlan')}: <span className="font-medium text-whatsapp-green">{planLabels[currentPlan] || currentPlan}</span>
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {formatCurrency(subscriptionPlans.find(p => p.id === currentPlan)?.price || 0)}{t('perMonth')}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Waza Plume Info Banner */}
      {isWazaPlume && (
        <div className="card p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-emerald-500/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <PenTool className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {language === 'fr' ? 'Plan Waza Plume Actif' : 'Waza Plume Plan Active'}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'fr'
                  ? 'Générateur de messages IA illimité - Pas de limites de conversations'
                  : 'Unlimited AI Message Generator - No conversation limits'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Découverte Info Banner */}
      {isDecouverte && (
        <div className="card p-6 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-blue-500/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Gift className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {language === 'fr' ? 'Essai Gratuit de 5 Jours' : '5-Day Free Trial'}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'fr'
                  ? 'Testez toutes les fonctionnalités - 20 messages inclus'
                  : 'Test all features - 20 messages included'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Subscription Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {subscriptionPlans.map((plan) => {
          const isCurrentPlan = currentPlan === plan.id;
          const isWazaPlumePlan = plan.id === 'plume';
          const isDecouvertePlan = plan.id === 'decouverte';

          return (
            <div
              key={plan.id}
              className={`card p-4 relative flex flex-col ${
                isCurrentPlan ? 'ring-2 ring-whatsapp-green' : ''
              } ${isWazaPlumePlan ? 'bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-900/20 dark:to-whatsapp-dark-light' : ''}
              ${isDecouvertePlan ? 'bg-gradient-to-b from-blue-50 to-white dark:from-blue-900/20 dark:to-whatsapp-dark-light' : ''}`}
            >
              {isCurrentPlan && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-whatsapp-green text-white text-xs font-medium px-3 py-1 rounded-full">
                    {language === 'fr' ? 'Plan actuel' : 'Current plan'}
                  </span>
                </div>
              )}

              {isWazaPlumePlan && !isCurrentPlan && (
                <div className="absolute top-2 right-2">
                  <PenTool className="w-5 h-5 text-emerald-500" />
                </div>
              )}

              {isDecouvertePlan && !isCurrentPlan && (
                <div className="absolute top-2 right-2">
                  <Gift className="w-5 h-5 text-blue-500" />
                </div>
              )}

              <div className="text-center mb-4 pt-2">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {plan.price === 0 ? (language === 'fr' ? 'Gratuit' : 'Free') : formatCurrency(plan.price)}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {t('perMonth')}
                    </span>
                  )}
                </div>
                {plan.conversationLimit > 0 ? (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {language === 'fr' ? 'Messages IA illimités' : 'Unlimited AI messages'}
                  </p>
                ) : (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                    {language === 'fr' ? 'Générateur illimité' : 'Unlimited generator'}
                  </p>
                )}
              </div>

              <ul className="space-y-2 mb-4 flex-1">
                {(language === 'fr' ? plan.features : plan.featuresEn).map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs">
                    <Check className="w-3 h-3 text-whatsapp-green flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleUpgrade(plan.id)}
                disabled={isCurrentPlan}
                className={`w-full py-2 rounded-lg font-medium transition-colors text-sm ${
                  isCurrentPlan
                    ? 'bg-gray-100 dark:bg-whatsapp-dark-border text-gray-500 dark:text-gray-400 cursor-not-allowed'
                    : isWazaPlumePlan
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : isDecouvertePlan
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-whatsapp-green text-white hover:bg-whatsapp-green-dark'
                }`}
              >
                {isCurrentPlan
                  ? language === 'fr'
                    ? 'Plan actuel'
                    : 'Current plan'
                  : plan.price === 0
                  ? language === 'fr'
                    ? 'Commencer'
                    : 'Start'
                  : t('upgrade')}
              </button>
            </div>
          );
        })}
      </div>

      {/* Meta Disclaimer */}
      <div className="card p-4 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">
              {language === 'fr' ? 'Note importante sur les conversations WhatsApp' : 'Important note about WhatsApp conversations'}
            </h4>
            <p className="text-xs text-amber-700 dark:text-amber-400">
              {language === 'fr'
                ? '⚠️ Inclus : Jusqu\'à 1 000 conversations/mois (limite gratuite officielle Meta). Au-delà, les tarifs standards Meta s\'appliquent directement via votre compte Meta Business. Les coûts Meta varient selon votre région (approximativement 10-150 FCFA par conversation).'
                : '⚠️ Included: Up to 1,000 conversations/month (official Meta free limit). Beyond that, standard Meta rates apply directly through your Meta Business account. Meta costs vary by region (approximately $0.005-$0.25 per conversation).'}
            </p>
          </div>
        </div>
      </div>

      {/* Plan Comparison */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {language === 'fr' ? 'Comparaison des plans' : 'Plan Comparison'}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-whatsapp-dark-border">
                <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">
                  {language === 'fr' ? 'Fonctionnalité' : 'Feature'}
                </th>
                {subscriptionPlans.map((plan) => (
                  <th
                    key={plan.id}
                    className="text-center py-3 px-2 text-gray-700 dark:text-gray-300 text-xs"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                {
                  feature: language === 'fr' ? 'Messages IA illimités' : 'Unlimited AI messages',
                  values: [false, true, true, true, true, true],
                },
                {
                  feature: language === 'fr' ? 'Canaux WhatsApp' : 'WhatsApp channels',
                  values: [false, false, true, true, true, true],
                },
                {
                  feature: language === 'fr' ? 'Base de connaissances' : 'Knowledge base',
                  values: [false, false, false, true, true, true],
                },
                {
                  feature: language === 'fr' ? 'Catalogue produits' : 'Product catalogue',
                  values: [false, false, false, false, true, true],
                },
                {
                  feature: language === 'fr' ? 'IA Multimédia' : 'Multimedia AI',
                  values: [false, false, false, false, true, true],
                },
                {
                  feature: language === 'fr' ? 'Support prioritaire' : 'Priority support',
                  values: [false, false, false, true, true, true],
                },
                {
                  feature: language === 'fr' ? 'Support VIP 24/7' : 'VIP 24/7 support',
                  values: [false, false, false, false, false, true],
                },
              ].map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 dark:border-whatsapp-dark-border"
                >
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                    {row.feature}
                  </td>
                  {row.values.map((value, vIndex) => (
                    <td key={vIndex} className="text-center py-3 px-2">
                      {typeof value === 'boolean' ? (
                        value ? (
                          <Check className="w-5 h-5 text-whatsapp-green mx-auto" />
                        ) : (
                          <span className="text-gray-300 dark:text-gray-600">—</span>
                        )
                      ) : (
                        <span className="font-medium text-gray-900 dark:text-white text-xs">{value}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={paymentModal.isOpen}
        onClose={() => setPaymentModal(prev => ({ ...prev, isOpen: false }))}
        planId={paymentModal.planId}
        planName={paymentModal.planName}
        amount={paymentModal.amount}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
