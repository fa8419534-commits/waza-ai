import { useState, useEffect, useRef } from 'react';
import { Shield, Check, ChevronDown, Users, DollarSign, TrendingUp, UserX, Calendar, Receipt } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { useToast } from './Toast.tsx';
import { formatCurrency } from '../utils.ts';

interface PaymentRecord {
  id: string;
  planId: string;
  planName: string;
  amount: number;
  senderPhone: string;
  timestamp: string;
}

interface Shop {
  id: string;
  shopName: string;
  email: string;
  plan: string;
  conversations: number;
  limit: number;
  registeredAt: string;
  status: 'active' | 'suspended';
}

export function AdminTab() {
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [shops, setShops] = useState<Shop[]>([
    {
      id: '1',
      shopName: 'Boutique Fashion Dakar',
      email: 'aminata@example.com',
      plan: 'starter',
      conversations: 45,
      limit: 1000,
      registeredAt: '2025-01-15',
      status: 'active',
    },
    {
      id: '2',
      shopName: 'Tech Store Abidjan',
      email: 'mamadou@example.com',
      plan: 'pro',
      conversations: 120,
      limit: 1000,
      registeredAt: '2025-02-20',
      status: 'active',
    },
    {
      id: '3',
      shopName: 'Cosmétiques Bamako',
      email: 'fatou@example.com',
      plan: 'premium',
      conversations: 340,
      limit: 1000,
      registeredAt: '2025-03-10',
      status: 'active',
    },
    {
      id: '4',
      shopName: 'ElectroShop Ouaga',
      email: 'ibrahim@example.com',
      plan: 'decouverte',
      conversations: 15,
      limit: 20,
      registeredAt: '2025-06-01',
      status: 'active',
    },
    {
      id: '5',
      shopName: 'Mode & Style Lomé',
      email: 'kofi@example.com',
      plan: 'artillerie',
      conversations: 750,
      limit: 1000,
      registeredAt: '2025-04-05',
      status: 'active',
    },
    {
      id: '6',
      shopName: 'Créations Amina',
      email: 'amina@example.com',
      plan: 'plume',
      conversations: 0,
      limit: 0,
      registeredAt: '2025-05-12',
      status: 'active',
    },
  ]);

  const plans = [
    { id: 'decouverte', name: language === 'fr' ? 'Waza Découverte' : 'Waza Discovery', limit: 20, price: 0 },
    { id: 'plume', name: 'Waza Plume', limit: 0, price: 3000 },
    { id: 'starter', name: language === 'fr' ? 'Starter (Démarreur)' : 'Starter', limit: 1000, price: 5000 },
    { id: 'pro', name: 'Pro', limit: 1000, price: 10000 },
    { id: 'premium', name: 'Premium', limit: 1000, price: 15000 },
    { id: 'artillerie', name: language === 'fr' ? 'Artillerie Lourde' : 'Heavy Artillery', limit: 1000, price: 20000 },
  ];

  // Load real payments from localStorage
  const [realPayments, setRealPayments] = useState<PaymentRecord[]>([]);
  const [realRevenue, setRealRevenue] = useState(0);

  useEffect(() => {
    const payments = JSON.parse(localStorage.getItem('waza_payments') || '[]');
    const revenue = parseFloat(localStorage.getItem('waza_total_revenue') || '0');
    setRealPayments(payments);
    setRealRevenue(revenue);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!openDropdown) return;
      const target = event.target as Node;
      const currentDropdown = dropdownRefs.current[openDropdown];
      if (currentDropdown && !currentDropdown.contains(target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openDropdown]);

  // Calculate stats
  const totalUsers = shops.length;
  const totalRevenue = shops.reduce((sum, shop) => {
    const plan = plans.find(p => p.id === shop.plan);
    return sum + (plan?.price || 0);
  }, 0);

  // Real revenue from actual payments
  const displayRevenue = realRevenue > 0 ? realRevenue : totalRevenue;

  const handlePlanChange = (shopId: string, planId: string) => {
    setShops(prevShops =>
      prevShops.map(shop =>
        shop.id === shopId
          ? { ...shop, plan: planId, limit: plans.find(p => p.id === planId)?.limit || 1000 }
          : shop
      )
    );
    const planName = plans.find(p => p.id === planId)?.name;
    showToast(language === 'fr' ? `Plan changé vers ${planName}` : `Plan changed to ${planName}`, 'success');
    setOpenDropdown(null);
  };

  const handleSuspend = (shopId: string) => {
    setShops(prevShops => {
      const shop = prevShops.find(s => s.id === shopId);
      const nextStatus = shop?.status === 'active' ? 'suspended' : 'active';

      showToast(
        nextStatus === 'suspended'
          ? (language === 'fr' ? 'Compte suspendu' : 'Account suspended')
          : (language === 'fr' ? 'Compte réactivé' : 'Account reactivated'),
        nextStatus === 'suspended' ? 'error' : 'success'
      );

      return prevShops.map(shop =>
        shop.id === shopId
          ? { ...shop, status: nextStatus }
          : shop
      );
    });

    setOpenDropdown(null);
  };

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="card p-6 bg-gradient-to-r from-red-500/10 to-orange-500/10 border-red-500/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
            <Shield className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {t('adminTitle')}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'fr'
                ? 'Gérez les boutiques inscrites et leurs abonnements'
                : 'Manage registered shops and their subscriptions'}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="card p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalUsers}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'fr' ? 'Utilisateurs inscrits' : 'Registered Users'}
              </p>
            </div>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="card p-4 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(displayRevenue)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'fr' ? 'Revenus réels (FCFA)' : 'Real Revenue (FCFA)'}
              </p>
              {realPayments.length > 0 && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  {realPayments.length} {language === 'fr' ? 'paiement(s) validé(s)' : 'validated payment(s)'}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="card p-4 bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {shops.filter(s => s.status === 'active').length}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'fr' ? 'Abonnements actifs' : 'Active Subscriptions'}
              </p>
            </div>
          </div>
        </div>

        {/* Plan Distribution */}
        <div className="card p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <div className="flex flex-wrap gap-1">
                {plans.slice(1).map(plan => {
                  const count = shops.filter(s => s.plan === plan.id).length;
                  return count > 0 ? (
                    <span key={plan.id} className="text-xs px-1.5 py-0.5 rounded bg-white dark:bg-whatsapp-dark-border text-gray-700 dark:text-gray-300">
                      {plan.name}: {count}
                    </span>
                  ) : null;
                })}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {language === 'fr' ? 'Distribution par plan' : 'Plan distribution'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Plan Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {plans.map((plan) => {
          const count = shops.filter((s) => s.plan === plan.id).length;
          const revenue = count * plan.price;
          return (
            <div key={plan.id} className="card p-3">
              <div className="text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{plan.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
                {plan.price > 0 && (
                  <p className="text-xs text-whatsapp-green mt-1">
                    {formatCurrency(revenue)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Users Table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-whatsapp-dark-border">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {t('registeredShops')}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-whatsapp-dark">
              <tr>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {t('shopNameCol')}
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {t('emailCol')}
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {language === 'fr' ? 'Date inscription' : 'Registration Date'}
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {t('planCol')}
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {t('conversationsCol')}
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {language === 'fr' ? 'Statut' : 'Status'}
                </th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {t('actionsCol')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-whatsapp-dark-border">
              {shops.map((shop) => (
                <tr key={shop.id} className={`hover:bg-gray-50 dark:hover:bg-whatsapp-dark ${shop.status === 'suspended' ? 'opacity-50' : ''}`}>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-whatsapp-green/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-whatsapp-green">
                          {shop.shopName.charAt(0)}
                        </span>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {shop.shopName}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                    {shop.email}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                    {new Date(shop.registeredAt).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US')}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        shop.plan === 'artillerie'
                          ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
                          : shop.plan === 'premium'
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                          : shop.plan === 'pro'
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                          : shop.plan === 'plume'
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : shop.plan === 'decouverte'
                          ? 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400'
                          : 'bg-gray-100 dark:bg-gray-800/30 text-gray-700 dark:text-gray-400'
                      }`}
                    >
                      {plans.find((p) => p.id === shop.plan)?.name}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {shop.limit > 0 && (
                        <div className="w-16 h-2 bg-gray-100 dark:bg-whatsapp-dark-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-whatsapp-green transition-all duration-500"
                            style={{
                              width: `${Math.min(100, (shop.conversations / shop.limit) * 100)}%`,
                            }}
                          />
                        </div>
                      )}
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {shop.limit > 0 ? `${shop.conversations}/${shop.limit}` : '—'}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        shop.status === 'active'
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                          : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                      }`}
                    >
                      {shop.status === 'active'
                        ? (language === 'fr' ? 'Actif' : 'Active')
                        : (language === 'fr' ? 'Suspendu' : 'Suspended')}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div
                        className="relative"
                        ref={(node) => {
                          dropdownRefs.current[shop.id] = node;
                        }}
                      >
                        <button
                          onClick={() =>
                            setOpenDropdown(openDropdown === shop.id ? null : shop.id)
                          }
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors text-sm font-medium"
                        >
                          {t('changePlan')}
                          <ChevronDown className="w-4 h-4" />
                        </button>
                        {openDropdown === shop.id && (
                          <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-100 dark:border-whatsapp-dark-border bg-white dark:bg-whatsapp-dark-light shadow-lg z-10">
                            {plans.map((plan) => (
                              <button
                                key={plan.id}
                                onClick={() => handlePlanChange(shop.id, plan.id)}
                                className={`w-full flex items-center justify-between px-4 py-2 text-sm first:rounded-t-lg last:rounded-b-lg hover:bg-gray-50 dark:hover:bg-whatsapp-dark-border ${
                                  shop.plan === plan.id
                                    ? 'bg-whatsapp-green/10 text-whatsapp-green'
                                    : 'text-gray-700 dark:text-gray-300'
                                }`}
                              >
                                {plan.name}
                                {shop.plan === plan.id && (
                                  <Check className="w-4 h-4" />
                                )}
                              </button>
                            ))}
                            <div className="border-t border-gray-100 dark:border-whatsapp-dark-border my-1" />
                            <button
                              onClick={() => handleSuspend(shop.id)}
                              className={`w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-whatsapp-dark-border ${
                                shop.status === 'active' ? 'text-red-600' : 'text-green-600'
                              }`}
                            >
                              {shop.status === 'active' ? (
                                <>
                                  <UserX className="w-4 h-4" />
                                  {language === 'fr' ? 'Suspendre' : 'Suspend'}
                                </>
                              ) : (
                                <>
                                  <Check className="w-4 h-4" />
                                  {language === 'fr' ? 'Réactiver' : 'Reactivate'}
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Real Payments */}
      {realPayments.length > 0 && (
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-whatsapp-dark-border">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Receipt className="w-5 h-5 text-emerald-600" />
              {language === 'fr' ? 'Paiements récents validés' : 'Recent validated payments'}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-whatsapp-dark">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {language === 'fr' ? 'Forfait' : 'Plan'}
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {language === 'fr' ? 'Montant' : 'Amount'}
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {language === 'fr' ? 'Téléphone' : 'Phone'}
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {language === 'fr' ? 'Date' : 'Date'}
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {language === 'fr' ? 'Statut' : 'Status'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-whatsapp-dark-border">
                {realPayments.slice().reverse().slice(0, 10).map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-whatsapp-dark">
                    <td className="py-3 px-4">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {payment.planName}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        {formatCurrency(payment.amount)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {payment.senderPhone}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {new Date(payment.timestamp).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                        <Check className="w-3 h-3" />
                        {language === 'fr' ? 'Validé' : 'Validated'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
