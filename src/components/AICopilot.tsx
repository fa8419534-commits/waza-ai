import { useState, useRef, useEffect } from 'react';
import { Send, X, Minimize2, Bot, Sparkles, User } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { useAuth } from '../hooks/useAuth.tsx';
import { useToast } from './Toast.tsx';
import { generateWithGroq } from '../lib/groqEngine.ts';

interface AICopilotProps {
  onNavigate?: (tabId: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export function AICopilot({ onNavigate }: AICopilotProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const userName = user?.fullName?.split(' ')[0] || (language === 'fr' ? 'DAOUDA' : 'DAOUDA');

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    if (messages.length === 0) {
      // Add personalized welcome message based on user
      setTimeout(() => {
        setMessages([
          {
            id: '0',
            sender: 'ai',
            content: language === 'fr'
              ? `Salut ${userName}! 👋 Je suis ton copilote Waza AI et je suis SUPER content de t'avoir ici! 🚀

Je vais t'accompagner pas à pas pour configurer ton compte et connecter ton WhatsApp. C'est super simple, promis!

Veux-tu qu'on commence la configuration ensemble? Dis-moi 'oui' et on y va!`
              : `Hey ${userName}! 👋 I'm your Waza AI copilot and I'm SUPER excited to have you here! 🚀

I'll guide you step-by-step to configure your account and connect your WhatsApp. It's super simple, I promise!

Would you like to start the configuration together? Just say 'yes' and let's go!`,
            timestamp: new Date(),
          },
        ]);
      }, 300);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
    showToast(language === 'fr' ? 'Assistant fermé - Cliquez sur l\'icône pour rouvrir' : 'Assistant closed - Click icon to reopen', 'info');
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Use 'welcome' mode for the welcome copilot
      const response = await generateWithGroq(input, 'welcome', language, userName);

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: response.content.replace(/\[NAVIGATE:([^\]]+)\]/g, '').trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      // Check for navigation command
      const navMatch = response.content.match(/\[NAVIGATE:([^\]]+)\]/);
      if (navMatch && onNavigate) {
        setTimeout(() => {
          onNavigate(navMatch[1]);
          showToast(language === 'fr' ? `Navigation vers ${navMatch[1]}` : `Navigating to ${navMatch[1]}`, 'success');
        }, 1000);
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: language === 'fr'
          ? 'Désolé, j\'ai eu un problème technique. Peux-tu reformuler ta question?'
          : 'Sorry, I had a technical issue. Can you rephrase your question?',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = async (action: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      content: action,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await generateWithGroq(action, 'welcome', language, userName);

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: response.content.replace(/\[NAVIGATE:([^\]]+)\]/g, '').trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      // Check for navigation command
      const navMatch = response.content.match(/\[NAVIGATE:([^\]]+)\]/);
      if (navMatch && onNavigate) {
        setTimeout(() => {
          onNavigate(navMatch[1]);
          showToast(language === 'fr' ? `Navigation vers ${navMatch[1]}` : `Navigating to ${navMatch[1]}`, 'success');
        }, 1000);
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: language === 'fr'
          ? 'Désolé, j\'ai eu un problème technique. Peux-tu reformuler ta question?'
          : 'Sorry, I had a technical issue. Can you rephrase your question?',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActions = [
    {
      label: t('helpSetup'),
      action: language === 'fr' ? 'Oui, je veux configurer mon WhatsApp' : 'Yes, I want to configure my WhatsApp',
    },
    {
      label: t('myConversations'),
      action: language === 'fr' ? 'Montre-moi mes conversations clients' : 'Show me my customer conversations',
    },
    {
      label: t('generateMessage'),
      action: language === 'fr' ? 'Aide-moi à créer un message de vente performant' : 'Help me create a powerful sales message',
    },
    {
      label: t('viewPricing'),
      action: language === 'fr' ? 'Je veux voir les tarifs et plans disponibles' : 'I want to see available pricing and plans',
    },
  ];

  // Floating button when closed
  if (!isOpen) {
    return (
      <button
        onClick={handleOpen}
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="w-14 h-14 bg-whatsapp-green rounded-full shadow-lg flex items-center justify-center hover:bg-whatsapp-green-dark transition-all animate-pulse-green hover:scale-110">
          <Bot className="w-7 h-7 text-white" />
        </div>
        {/* Notification badge */}
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce shadow-sm">
          <Sparkles className="w-3 h-3 text-yellow-900" />
        </span>
        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-gray-900 dark:bg-whatsapp-dark-light text-white text-xs py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
          {t('openAssistant')}
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900 dark:border-l-whatsapp-dark-light" />
        </div>
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 bg-white dark:bg-whatsapp-dark-light rounded-2xl shadow-2xl border border-gray-100 dark:border-whatsapp-dark-border overflow-hidden transition-all duration-300 ${
        isMinimized ? 'w-80 h-14' : 'w-80 sm:w-96 h-[500px] sm:h-[550px]'
      }`}
    >
      {/* Header */}
      <div className="h-14 px-4 bg-whatsapp-green flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-white text-sm">{t('copilotTitle')}</span>
            <span className="text-white/70 text-xs">Powered by Groq</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 rounded hover:bg-white/10 transition-colors"
            title={isMinimized ? 'Expand' : 'Minimize'}
          >
            <Minimize2 className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={handleClose}
            className="p-1.5 rounded hover:bg-white/10 transition-colors"
            title="Close"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div ref={messagesContainerRef} className="h-[calc(100%-7rem)] overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-whatsapp-dark">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    msg.sender === 'user'
                      ? 'bg-whatsapp-green text-white rounded-br-none'
                      : 'bg-white dark:bg-whatsapp-dark-light text-gray-900 dark:text-white rounded-bl-none border border-gray-100 dark:border-whatsapp-dark-border'
                  }`}
                >
                  {msg.sender === 'ai' ? (
                    <div className="flex items-center gap-1 mb-1 text-whatsapp-green text-xs font-medium">
                      <Bot className="w-3 h-3" />
                      Waza AI
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 mb-1 text-white/80 text-xs font-medium">
                      <User className="w-3 h-3" />
                      {userName}
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-whatsapp-dark-light rounded-lg px-3 py-2 border border-gray-100 dark:border-whatsapp-dark-border">
                  <div className="flex items-center gap-1">
                    <Bot className="w-3 h-3 text-whatsapp-green" />
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

            {/* Quick Actions */}
            {messages.length === 1 && (
              <div className="space-y-2 pt-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  {t('quickSuggestions')}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.action)}
                      disabled={isTyping}
                      className="text-xs px-3 py-1.5 rounded-full bg-whatsapp-green/10 text-whatsapp-green hover:bg-whatsapp-green/20 transition-colors disabled:opacity-50"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="h-14 p-2 border-t border-gray-100 dark:border-whatsapp-dark-border bg-white dark:bg-whatsapp-dark-light">
            <div className="flex items-center gap-2 h-full">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('copilotPlaceholder')}
                className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white text-sm input-focus"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="p-2 bg-whatsapp-green text-white rounded-lg hover:bg-whatsapp-green-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
