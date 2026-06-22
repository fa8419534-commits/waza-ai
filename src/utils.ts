import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();

  if (diff < 60000) return 'À l\'instant';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} min`;
  if (diff < 86400000) return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  if (diff < 604800000) return date.toLocaleDateString('fr-FR', { weekday: 'short' });
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function getGreeting(language: 'fr' | 'en' = 'fr'): string {
  const hour = new Date().getHours();
  if (language === 'en') {
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }
  if (hour < 12) return 'Bonjour';
  if (hour < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function getWebhookUrl(profileId: string): string {
  return `https://webhook.waza.ai/whatsapp/${profileId}`;
}

export function getVerificationToken(): string {
  return 'waza_verify_' + Math.random().toString(36).substring(2, 10);
}

export function getWhatsAppLink(phoneNumber: string): string {
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}`;
}

export interface MockAIResponse {
  text: string;
  action?: 'navigate' | 'help';
  targetTab?: string;
}

export function mockAIResponse(userMessage: string, language: 'fr' | 'en'): MockAIResponse {
  const lowerMessage = userMessage.toLowerCase();

  // Navigation commands
  const navPatterns = {
    conversations: ['conversation', 'inbox', 'message', 'chat', 'client'],
    'ai-channels': ['ia', 'ai', 'canaux', 'channels', 'whatsapp', 'configuration', 'parametre', 'setting'],
    generator: ['generer', 'generate', 'message', 'marketing', 'pub', 'publicite', 'ad'],
    pricing: ['prix', 'price', 'tarif', 'plan', 'subscription', 'abonnement', 'upgrade', 'facture', 'billing'],
  };

  for (const [tab, keywords] of Object.entries(navPatterns)) {
    for (const keyword of keywords) {
      if (lowerMessage.includes(keyword)) {
        const responses = language === 'fr' ? {
          conversations: 'Je vous emmène à vos conversations!',
          'ai-channels': 'Voici les paramètres de votre IA et canaux!',
          generator: 'Accès au générateur de messages!',
          pricing: 'Voici vos tarifs et votre utilisation!',
        } : {
          conversations: 'Taking you to your conversations!',
          'ai-channels': 'Here are your AI and channel settings!',
          generator: 'Access to message generator!',
          pricing: 'Here are your pricing and usage details!',
        };
        return {
          text: responses[tab as keyof typeof responses] || '',
          action: 'navigate',
          targetTab: tab,
        };
      }
    }
  }

  // General help
  if (lowerMessage.includes('aide') || lowerMessage.includes('help') || lowerMessage.includes('comment')) {
    return {
      text: language === 'fr'
        ? 'Je suis là pour vous aider! Waza AI vous permet d\'automatiser vos ventes WhatsApp. Vous pouvez:\n\n• Gérer vos conversations client\n• Configurer votre IA avec des consignes personnalisées\n• Générer du contenu marketing\n• Mettre à niveau votre plan\n\nQue souhaitez-vous faire?'
        : 'I\'m here to help! Waza AI lets you automate your WhatsApp sales. You can:\n\n• Manage customer conversations\n• Configure your AI with custom instructions\n• Generate marketing content\n• Upgrade your plan\n\nWhat would you like to do?',
    };
  }

  // Default helpful responses
  const defaultResponses = language === 'fr' ? [
    'C\'est une excellente question! Je peux vous aider à naviguer dans Waza AI. Demandez-moi de vous montrer les conversations, les paramètres IA, ou les tarifs.',
    'Je suis votre assistant Waza AI. Dites-moi ce que vous voulez faire - gérer vos clients, configurer votre IA, ou générer du contenu!',
    'Besoin d\'aide avec Waza AI? Je peux vous guider vers n\'importe quelle section du tableau de bord.',
  ] : [
    'That\'s a great question! I can help you navigate Waza AI. Ask me to show you conversations, AI settings, or pricing.',
    'I\'m your Waza AI assistant. Tell me what you want to do - manage customers, configure AI, or generate content!',
    'Need help with Waza AI? I can guide you to any section of the dashboard.',
  ];

  return {
    text: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
  };
}

export function generateMockQRCode(phoneNumber: string): string {
  void phoneNumber;
  // Generate a simple SVG-based QR code placeholder
  const size = 200;
  const modules = 25;
  const moduleSize = size / modules;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" class="w-full h-full">`;
  svg += `<rect width="${size}" height="${size}" fill="white"/>`;

  // Add finder patterns (the three position squares)
  const finderPositions = [[0, 0], [modules - 7, 0], [0, modules - 7]];
  for (const [x, y] of finderPositions) {
    svg += `<rect x="${x * moduleSize}" y="${y * moduleSize}" width="${7 * moduleSize}" height="${7 * moduleSize}" fill="black"/>`;
    svg += `<rect x="${(x + 1) * moduleSize}" y="${(y + 1) * moduleSize}" width="${5 * moduleSize}" height="${5 * moduleSize}" fill="white"/>`;
    svg += `<rect x="${(x + 2) * moduleSize}" y="${(y + 2) * moduleSize}" width="${3 * moduleSize}" height="${3 * moduleSize}" fill="black"/>`;
  }

  // Add random pattern for data modules
  for (let i = 0; i < modules; i++) {
    for (let j = 0; j < modules; j++) {
      if (Math.random() > 0.5) {
        // Skip finder pattern areas
        if ((i < 8 && j < 8) || (i < 8 && j > modules - 9) || (i > modules - 9 && j < 8)) continue;
        svg += `<rect x="${i * moduleSize}" y="${j * moduleSize}" width="${moduleSize - 0.5}" height="${moduleSize - 0.5}" fill="black"/>`;
      }
    }
  }

  svg += '</svg>';
  return 'data:image/svg+xml;base64,' + btoa(svg);
}

// Generate conversational mock messages
export function generateMockMessageContent(sender: 'customer' | 'ai', context: string = 'general'): string {
  void context;
  const customerMessages = [
    'Bonjour, j\'aimerais connaître vos prix',
    'Est-ce que vous livrez à domicile?',
    'Avez-vous ce produit en stock?',
    'Quels sont vos horaires?',
    'Merci beaucoup pour votre aide!',
  ];

  const aiMessages = [
    'Bonjour! Je suis l\'assistant de cette boutique. Comment puis-je vous aider?',
    'Oui, nous livrons à domicile dans toute la ville. Les frais de livraison sont de 1000 FCFA.',
    'Bien sûr! Pouvez-vous me dire quel produit vous intéresse?',
    'Nous sommes ouverts de 8h à 20h, du lundi au samedi.',
    'Je vous en prie! N\'hésitez pas si vous avez d\'autres questions.',
  ];

  const messages = sender === 'customer' ? customerMessages : aiMessages;
  return messages[Math.floor(Math.random() * messages.length)];
}
