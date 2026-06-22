import { useState, useEffect, useRef } from 'react';
import { Search, Phone, Send, Bot, User, MoreVertical, CheckCheck, AlertCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { useToast } from './Toast.tsx';
import { Conversation, Message } from '../types.ts';
import { generateId, formatTime } from '../utils.ts';

export function ConversationsTab() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [aiActive, setAiActive] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const { showToast } = useToast();

  // Mock conversations
  const mockConversations: Conversation[] = [
    {
      id: '1',
      customerId: 'c1',
      customerName: 'Aminata Diallo',
      customerPhone: '+221 77 123 45 67',
      channel: 'whatsapp',
      aiActive: true,
      lastMessage: language === 'fr' ? 'Merci pour votre aide!' : 'Thank you for your help!',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      unreadCount: 0,
    },
    {
      id: '2',
      customerId: 'c2',
      customerName: 'Mamadou Keita',
      customerPhone: '+221 78 987 65 43',
      channel: 'whatsapp',
      aiActive: true,
      lastMessage: language === 'fr' ? 'Avez-vous ce produit en rouge?' : 'Do you have this product in red?',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      unreadCount: 2,
    },
    {
      id: '3',
      customerId: 'c3',
      customerName: 'Fatou Sow',
      customerPhone: '+221 76 555 44 33',
      channel: 'instagram',
      aiActive: true,
      lastMessage: language === 'fr' ? 'Quels sont vos horaires?' : 'What are your hours?',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      unreadCount: 1,
    },
    {
      id: '4',
      customerId: 'c4',
      customerName: 'Ibrahim Ba',
      customerPhone: '+221 70 111 22 33',
      channel: 'messenger',
      aiActive: true,
      lastMessage: language === 'fr' ? 'Votre commande est prête' : 'Your order is ready',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      unreadCount: 0,
    },
  ];

  useEffect(() => {
    setConversations(mockConversations);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      // Generate mock messages for selected conversation
      const mockMessages: Message[] = [
        {
          id: generateId(),
          conversationId: selectedConversation.id,
          sender: 'customer',
          content: language === 'fr' ? 'Bonjour, j\'aimerais connaître vos prix' : 'Hello, I would like to know your prices',
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        },
        {
          id: generateId(),
          conversationId: selectedConversation.id,
          sender: 'ai',
          content: language === 'fr'
            ? 'Bonjour! Bienvenue! Je suis l\'assistant de cette boutique. Nous vendons divers produits à des prix compétitifs. Que recherchez-vous exactement?'
            : 'Hello! Welcome! I\'m the assistant for this shop. We sell various products at competitive prices. What are you looking for exactly?',
          timestamp: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
        },
        {
          id: generateId(),
          conversationId: selectedConversation.id,
          sender: 'customer',
          content: language === 'fr' ? 'Je cherche des chaussures de sport' : 'I\'m looking for sports shoes',
          timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
        },
        {
          id: generateId(),
          conversationId: selectedConversation.id,
          sender: 'ai',
          content: language === 'fr'
            ? 'Excellent choix! Nous avons plusieurs modèles de chaussures de sport:\n\n👟 Nike Air Max - 45,000 FCFA\n👟 Adidas UltraBoost - 50,000 FCFA\n👟 Puma RS-X - 35,000 FCFA\n\nLaquelle vous intéresse?'
            : 'Excellent choice! We have several sports shoe models:\n\n👟 Nike Air Max - $45\n👟 Adidas UltraBoost - $50\n👟 Puma RS-X - $35\n\nWhich one interests you?',
          timestamp: new Date(Date.now() - 1000 * 60 * 23).toISOString(),
        },
      ];
      setMessages(mockMessages);
      setAiActive(selectedConversation.aiActive);
    }
  }, [selectedConversation, language]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message: Message = {
      id: generateId(),
      conversationId: selectedConversation.id,
      sender: 'merchant',
      content: newMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, message]);
    setNewMessage('');

    // Simulate AI response
    if (aiActive) {
      setTimeout(() => {
        const aiResponse: Message = {
          id: generateId(),
          conversationId: selectedConversation.id,
          sender: 'ai',
          content: language === 'fr'
            ? 'Votre message a été envoyé au client.'
            : 'Your message has been sent to the customer.',
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, aiResponse]);
      }, 1000);
    }
  };

  const toggleConversationMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleMenuAction = (action: 'details' | 'markUnread') => {
    setMenuOpen(false);
    if (action === 'details') {
      showToast(
        language === 'fr'
          ? 'Détails de la conversation disponibles bientôt'
          : 'Conversation details coming soon',
        'info'
      );
      return;
    }

    showToast(
      language === 'fr'
        ? 'Conversation marquée comme non lue'
        : 'Conversation marked as unread',
      'success'
    );
  };

  const filteredConversations = conversations.filter((c) =>
    c.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-12rem)] flex bg-white dark:bg-whatsapp-dark-light rounded-xl border border-gray-100 dark:border-whatsapp-dark-border overflow-hidden">
      {/* Conversations List */}
      <div
        className={`w-full md:w-80 lg:w-96 border-r border-gray-100 dark:border-whatsapp-dark-border flex flex-col ${
          selectedConversation ? 'hidden md:flex' : 'flex'
        }`}
      >
        {/* Search */}
        <div className="p-4 border-b border-gray-100 dark:border-whatsapp-dark-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={language === 'fr' ? 'Rechercher une conversation...' : 'Search conversations...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv)}
              className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 dark:hover:bg-whatsapp-dark-border transition-colors border-b border-gray-100 dark:border-whatsapp-dark-border text-left ${
                selectedConversation?.id === conv.id ? 'bg-gray-50 dark:bg-whatsapp-dark-border' : ''
              }`}
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-whatsapp-green/10 flex items-center justify-center flex-shrink-0">
                <span className="text-whatsapp-green font-medium">
                  {conv.customerName.charAt(0)}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900 dark:text-white truncate">
                    {conv.customerName}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatTime(new Date(conv.lastMessageTime))}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {conv.lastMessage}
                  </p>
                  {conv.unreadCount > 0 && (
                    <span className="bg-whatsapp-green text-white text-xs font-medium px-2 py-0.5 rounded-full">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      conv.channel === 'whatsapp'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                        : conv.channel === 'instagram'
                        ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400'
                        : conv.channel === 'messenger'
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                        : 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {conv.channel.charAt(0).toUpperCase() + conv.channel.slice(1)}
                  </span>
                  {conv.aiActive && (
                    <span className="text-xs text-whatsapp-green flex items-center gap-1">
                      <Bot className="w-3 h-3" />
                      {language === 'fr' ? 'IA' : 'AI'}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat View */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-100 dark:border-whatsapp-dark-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedConversation(null)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border text-gray-600 dark:text-gray-300"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="w-10 h-10 rounded-full bg-whatsapp-green/10 flex items-center justify-center">
                <span className="text-whatsapp-green font-medium">
                  {selectedConversation.customerName.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {selectedConversation.customerName}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {selectedConversation.customerPhone}
                </p>
              </div>
            </div>

            {/* AI Toggle - Human Takeover Switch */}
            <div className="flex items-center gap-3">
              <div
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl ${
                  aiActive
                    ? 'bg-whatsapp-green/10 border border-whatsapp-green/20'
                    : 'bg-amber-100 dark:bg-amber-900/30 border border-amber-300 dark:border-amber-700'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  aiActive
                    ? 'bg-whatsapp-green/20'
                    : 'bg-amber-200 dark:bg-amber-800'
                }`}>
                  {aiActive ? (
                    <Bot className="w-5 h-5 text-whatsapp-green" />
                  ) : (
                    <User className="w-5 h-5 text-amber-700 dark:text-amber-300" />
                  )}
                </div>
                <div className="flex flex-col">
                  <span className={`text-sm font-semibold ${
                    aiActive ? 'text-whatsapp-green' : 'text-amber-700 dark:text-amber-300'
                  }`}>
                    {aiActive
                      ? (language === 'fr' ? '🤖 IA Active' : '🤖 AI Active')
                      : (language === 'fr' ? '👤 Mode Manuel' : '👤 Manual Mode')}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {aiActive
                      ? (language === 'fr' ? 'L\'IA répond automatiquement' : 'AI responds automatically')
                      : (language === 'fr' ? 'IA en pause - Vous reprenez la main' : 'AI paused - You take over')}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setAiActive(!aiActive);
                    showToast(
                      aiActive
                        ? (language === 'fr' ? 'Mode Manuel activé - IA en pause' : 'Manual Mode activated - AI paused')
                        : (language === 'fr' ? 'IA réactivée' : 'AI reactivated'),
                      aiActive ? 'info' : 'success'
                    );
                  }}
                  className={`toggle-switch ${aiActive ? 'toggle-switch-active' : 'toggle-switch-bg'} scale-110`}
                >
                  <span className={`toggle-switch-thumb ${aiActive ? 'toggle-switch-thumb-active' : 'toggle-switch-thumb-inactive'}`} />
                </button>
              </div>
              <div className="relative" ref={menuRef}>
                <button
                  onClick={toggleConversationMenu}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border text-gray-500"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-100 dark:border-whatsapp-dark-border bg-white dark:bg-whatsapp-dark-light shadow-lg z-10">
                    <button
                      onClick={() => handleMenuAction('details')}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-whatsapp-dark-border"
                    >
                      {language === 'fr' ? 'Voir les détails' : 'View details'}
                    </button>
                    <button
                      onClick={() => handleMenuAction('markUnread')}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-whatsapp-dark-border"
                    >
                      {language === 'fr' ? 'Marquer comme non lu' : 'Mark as unread'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Manual Mode Banner */}
          {!aiActive && (
            <div className="mx-4 mt-2 p-3 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/40 dark:to-orange-900/40 rounded-lg border border-amber-300 dark:border-amber-700 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                  {language === 'fr' ? 'IA en pause pour ce client' : 'AI paused for this client'}
                </p>
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  {language === 'fr'
                    ? 'Vous êtes maintenant en contrôle direct. Les messages ne sont pas traités par l\'IA.'
                    : 'You are now in direct control. Messages are not processed by the AI.'}
                </p>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-whatsapp-dark">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'customer' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`message-bubble ${
                    msg.sender === 'customer'
                      ? 'message-bubble-customer'
                      : msg.sender === 'merchant'
                      ? 'bg-whatsapp-green text-white rounded-br-none'
                      : 'message-bubble-ai'
                  }`}
                >
                  {msg.sender === 'ai' && (
                    <div className="flex items-center gap-1 mb-1 text-whatsapp-green text-xs font-medium">
                      <Bot className="w-3 h-3" />
                      Waza AI
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-xs opacity-70">
                      {formatTime(new Date(msg.timestamp))}
                    </span>
                    {msg.sender !== 'customer' && (
                      <CheckCheck className="w-4 h-4 opacity-70" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-100 dark:border-whatsapp-dark-border bg-white dark:bg-whatsapp-dark-light">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={t('typeMessage')}
                className="flex-1 px-4 py-3 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm"
              />
              <button
                onClick={handleSendMessage}
                className="p-3 bg-whatsapp-green text-white rounded-lg hover:bg-whatsapp-green-dark transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-whatsapp-dark-border flex items-center justify-center mx-auto mb-4">
              <Phone className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500 dark:text-gray-400">
              {language === 'fr'
                ? 'Sélectionnez une conversation pour commencer'
                : 'Select a conversation to start'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
