import { useState } from 'react';
import {
  MessageCircle,
  Settings,
  Sparkles,
  CreditCard,
  Shield,
  Menu,
  X,
  ExternalLink,
  Zap,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth.tsx';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { TabId } from '../types.ts';
import { DashboardHeader } from './Header.tsx';
import { ConversationsTab } from './ConversationsTab.tsx';
import { AIChannelsTab } from './AIChannelsTab.tsx';
import { GeneratorTab } from './GeneratorTab.tsx';
import { PricingTab } from './PricingTab.tsx';
import { AdminTab } from './AdminTab.tsx';
import { WelcomeBanner } from './WelcomeBanner.tsx';
import { AICopilot } from './AICopilot.tsx';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabId>('conversations');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { t, language } = useLanguage();

  const isAdmin = user?.email === 'fa8419534@gmail.com';

  const tabs = [
    {
      id: 'conversations' as TabId,
      icon: MessageCircle,
      label: t('tabConversations'),
    },
    {
      id: 'ai-channels' as TabId,
      icon: Settings,
      label: t('tabAiChannels'),
    },
    {
      id: 'generator' as TabId,
      icon: Sparkles,
      label: t('tabGenerator'),
    },
    {
      id: 'pricing' as TabId,
      icon: CreditCard,
      label: t('tabPricing'),
    },
  ];

  if (isAdmin) {
    tabs.push({
      id: 'admin' as TabId,
      icon: Shield,
      label: t('tabAdmin'),
    });
  }

  const handleNavigateToTab = (tabId: string) => {
    setActiveTab(tabId as TabId);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-whatsapp-dark flex flex-col">
      <DashboardHeader />

      {/* WhatsApp Contact Banner */}
      <div className="bg-gradient-to-r from-whatsapp-green to-emerald-600 px-4 py-2.5 text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5" />
            <p className="text-sm">
              {t('needCustomAutomation')}
            </p>
          </div>
          <a
            href={language === 'fr'
              ? "https://wa.me/2250767159351?text=Bonjour%2C%20je%20souhaite%20en%20savoir%20plus%20sur%20vos%20services%20d%27automatisation."
              : "https://wa.me/2250767159351?text=Hello%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20automation%20services."}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {t('contactOurTeam')}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Mobile sidebar toggle */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed bottom-4 left-4 z-40 p-3 bg-whatsapp-green text-white rounded-full shadow-lg"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 z-40 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static inset-y-0 left-0 z-50
            w-64 bg-white dark:bg-whatsapp-dark-light border-r border-gray-100 dark:border-whatsapp-dark-border
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100 dark:border-whatsapp-dark-border lg:hidden">
            <span className="font-semibold text-gray-900 dark:text-white">Menu</span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`w-full sidebar-item ${activeTab === tab.id ? 'sidebar-item-active' : ''}`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
                {tab.id === 'admin' && (
                  <span className="ml-auto px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs rounded-full">
                    {language === 'fr' ? 'Secret' : 'Admin'}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Usage indicator in sidebar */}
          <div className="absolute bottom-16 left-0 right-0 p-4 border-t border-gray-100 dark:border-whatsapp-dark-border">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  {t('conversationsLabel')}
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {user?.conversationCount || 0} / {user?.conversationLimit || 150}
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 dark:bg-whatsapp-dark rounded-full overflow-hidden">
                <div
                  className="h-full bg-whatsapp-green transition-all duration-500"
                  style={{
                    width: `${Math.min(100, ((user?.conversationCount || 0) / (user?.conversationLimit || 150)) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Dawoud Digital Lab Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-r from-whatsapp-green/5 to-emerald-500/5 border-t border-gray-100 dark:border-whatsapp-dark-border">
            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t('poweredBy')}
              </p>
              <p className="text-sm font-semibold bg-gradient-to-r from-whatsapp-green to-emerald-600 bg-clip-text text-transparent">
                Dawoud Digital Lab
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-auto">
          <WelcomeBanner />

          <div className="p-4 sm:p-6">
            {activeTab === 'conversations' && <ConversationsTab />}
            {activeTab === 'ai-channels' && <AIChannelsTab />}
            {activeTab === 'generator' && <GeneratorTab />}
            {activeTab === 'pricing' && <PricingTab onUpgrade={() => setActiveTab('pricing')} />}
            {activeTab === 'admin' && isAdmin && <AdminTab />}
          </div>
        </main>
      </div>

      {/* AI Copilot */}
      <AICopilot onNavigate={handleNavigateToTab} />
    </div>
  );
}
