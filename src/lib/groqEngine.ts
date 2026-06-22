import type { Language } from '../hooks/useLanguage.tsx';
import {
  GROQ_CONFIG,
  buildSystemPrompt,
  createGroqRequest,
  isGroqConfigured
} from './groqConfig';

interface GroqResponse {
  content: string;
}

// Storage keys
const KNOWLEDGE_BASE_KEY = 'waza_knowledge_base';
const AI_INSTRUCTIONS_KEY = 'waza_ai_instructions';
const AI_TONE_KEY = 'waza_ai_tone';
const WHATSAPP_CONFIG_KEY = 'waza_whatsapp_config';
const AUTO_REMINDER_KEY = 'waza_auto_reminder';
const REMINDER_TEMPLATE_KEY = 'waza_reminder_template';
const PRODUCTS_KEY = 'waza_products';

/**
 * Save AI instructions to localStorage
 */
export function saveAIInstructions(instructions: string): void {
  localStorage.setItem(AI_INSTRUCTIONS_KEY, instructions);
}

/**
 * Get AI instructions from localStorage
 */
export function getAIInstructions(): string {
  return localStorage.getItem(AI_INSTRUCTIONS_KEY) || '';
}

/**
 * Save AI tone to localStorage
 */
export function saveAITone(tone: string): void {
  localStorage.setItem(AI_TONE_KEY, tone);
}

/**
 * Get AI tone from localStorage
 */
export function getAITone(): string {
  return localStorage.getItem(AI_TONE_KEY) || 'professional';
}

/**
 * Save WhatsApp config to localStorage
 */
export function saveWhatsAppConfig(config: { phoneId: string; wabaId: string; accessToken: string }): void {
  localStorage.setItem(WHATSAPP_CONFIG_KEY, JSON.stringify(config));
}

/**
 * Get WhatsApp config from localStorage
 */
export function getWhatsAppConfig(): { phoneId: string; wabaId: string; accessToken: string } {
  const stored = localStorage.getItem(WHATSAPP_CONFIG_KEY);
  return stored ? JSON.parse(stored) : { phoneId: '', wabaId: '', accessToken: '' };
}

/**
 * Save auto reminder setting to localStorage
 */
export function saveAutoReminder(enabled: boolean): void {
  localStorage.setItem(AUTO_REMINDER_KEY, JSON.stringify(enabled));
}

/**
 * Get auto reminder setting from localStorage
 */
export function getAutoReminder(): boolean {
  const stored = localStorage.getItem(AUTO_REMINDER_KEY);
  return stored ? JSON.parse(stored) : false;
}

/**
 * Save reminder template to localStorage
 */
export function saveReminderTemplate(template: string): void {
  localStorage.setItem(REMINDER_TEMPLATE_KEY, template);
}

/**
 * Get reminder template from localStorage
 */
export function getReminderTemplate(): string {
  return localStorage.getItem(REMINDER_TEMPLATE_KEY) || '';
}

/**
 * Save products to localStorage
 */
export function saveProducts(products: Array<{ title: string; price: string }>): void {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

/**
 * Get products from localStorage
 */
export function getProducts(): Array<{ title: string; price: string }> {
  const stored = localStorage.getItem(PRODUCTS_KEY);
  return stored ? JSON.parse(stored) : [];
}

/**
 * Format products for AI context
 */
export function formatProductsForAI(products: Array<{ title: string; price: string }>, language: 'fr' | 'en'): string {
  const validProducts = products.filter(p => p.title && p.price);
  if (validProducts.length === 0) return '';

  return validProducts.map((p, i) =>
    language === 'fr'
      ? `${i + 1}. ${p.title} - ${p.price} FCFA`
      : `${i + 1}. ${p.title} - ${p.price} FCFA`
  ).join('\n');
}

/**
 * Store merchant's knowledge base in localStorage
 */
export function saveKnowledgeBase(knowledgeBase: string): void {
  localStorage.setItem(KNOWLEDGE_BASE_KEY, knowledgeBase);
}

/**
 * Retrieve merchant's knowledge base from localStorage
 */
export function getKnowledgeBase(): string {
  return localStorage.getItem(KNOWLEDGE_BASE_KEY) || '';
}

/**
 * Main function to generate content with Groq AI
 * Integrates merchant's knowledge base into the system prompt
 */
export async function generateWithGroq(
  prompt: string,
  type: 'generator' | 'copilot' | 'welcome',
  language: Language,
  userName: string = 'Cher marchand',
  customKnowledgeBase?: string
): Promise<GroqResponse> {
  // Use provided knowledge base or retrieve from storage
  const knowledgeBase = customKnowledgeBase || getKnowledgeBase();

  // Build system prompt with knowledge base integration
  const systemPrompt = buildSystemPrompt(type, language, userName, knowledgeBase);

  // Check if Groq API is configured
  if (!isGroqConfigured()) {
    // Fallback to enhanced mock responses
    return generateEnhancedMockResponse(prompt, type, language, userName);
  }

  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  try {
    const request = createGroqRequest(systemPrompt, prompt);

    const response = await fetch(GROQ_CONFIG.apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Groq API error:', errorData);
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';

    return { content };
  } catch (error) {
    console.error('Groq API request failed:', error);
    // Fallback to mock responses on error
    return generateEnhancedMockResponse(prompt, type, language, userName);
  }
}

/**
 * Generate sandbox chat response with full AI integration
 * Uses instructions, knowledge base, and products
 */
export async function generateSandboxResponse(
  prompt: string,
  language: 'fr' | 'en',
  shopName: string
): Promise<GroqResponse> {
  // Get all merchant data
  const instructions = getAIInstructions();
  const knowledgeBase = getKnowledgeBase();
  const products = getProducts();
  const productsText = formatProductsForAI(products, language);

  // Build system prompt with all merchant data
  const systemPrompt = buildSystemPrompt(
    'sandbox',
    language,
    shopName,
    knowledgeBase,
    instructions,
    productsText
  );

  // Check if Groq API is configured
  if (!isGroqConfigured()) {
    // Fallback to mock response
    return generateMockSandboxResponse(prompt, instructions, knowledgeBase, productsText, language, shopName);
  }

  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  try {
    const request = createGroqRequest(systemPrompt, prompt);

    const response = await fetch(GROQ_CONFIG.apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Groq API error:', errorData);
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';

    return { content };
  } catch (error) {
    console.error('Groq API request failed:', error);
    // Fallback to mock response
    return generateMockSandboxResponse(prompt, instructions, knowledgeBase, productsText, language, shopName);
  }
}

/**
 * Mock sandbox response generator
 */
function generateMockSandboxResponse(
  input: string,
  instructions: string,
  knowledgeBase: string,
  products: string,
  language: 'fr' | 'en',
  shopName: string
): GroqResponse {
  const lowerInput = input.toLowerCase();

  // Check knowledge base for specific info
  if (knowledgeBase) {
    // Price queries
    if (lowerInput.includes('prix') || lowerInput.includes('price') || lowerInput.includes('coûte') || lowerInput.includes('cost')) {
      const priceMatch = knowledgeBase.match(/(\d[\d\s,]*)\s*(?:fcfa|f|francs?)/gi);
      if (priceMatch && priceMatch.length > 0) {
        return {
          content: language === 'fr'
            ? `D'après nos informations, voici nos tarifs: ${priceMatch.slice(0, 2).join(', ')}. Souhaitez-vous plus de détails ou passer commande? 💰`
            : `According to our pricing: ${priceMatch.slice(0, 2).join(', ')}. Would you like more details or to place an order? 💰`
        };
      }
    }

    // Delivery queries
    if (lowerInput.includes('livraison') || lowerInput.includes('delivery') || lowerInput.includes('délai')) {
      const deliveryLine = knowledgeBase.split('\n').find(l =>
        l.toLowerCase().includes('livraison') ||
        l.toLowerCase().includes('delivery') ||
        l.toLowerCase().includes('délai')
      );
      if (deliveryLine) {
        return {
          content: language === 'fr'
            ? `Concernant la livraison: ${deliveryLine}. D'autres questions? 📦`
            : `Regarding delivery: ${deliveryLine}. Any other questions? 📦`
        };
      }
    }

    // Hours queries
    if (lowerInput.includes('heure') || lowerInput.includes('hour') || lowerInput.includes('ouvert') || lowerInput.includes('open')) {
      const hoursLine = knowledgeBase.split('\n').find(l =>
        l.toLowerCase().includes('heure') ||
        l.toLowerCase().includes('horaire') ||
        l.toLowerCase().includes('hour')
      );
      if (hoursLine) {
        return {
          content: language === 'fr'
            ? `Nos horaires: ${hoursLine}. On vous attend! ⏰`
            : `Our hours: ${hoursLine}. We're waiting for you! ⏰`
        };
      }
    }
  }

  // Check products
  if (products) {
    if (lowerInput.includes('produit') || lowerInput.includes('product') || lowerInput.includes('vendez') || lowerInput.includes('sell') || lowerInput.includes('available')) {
      return {
        content: language === 'fr'
          ? `Voici nos produits disponibles:\n${products}\nLequel vous intéresse? 🛍️`
          : `Here are our available products:\n${products}\nWhich one interests you? 🛍️`
      };
    }
  }

  // Apply instructions tone
  const isEnthusiastic = instructions.toLowerCase().includes('enthousiaste') ||
                         instructions.toLowerCase().includes('enthousiastic') ||
                         instructions.toLowerCase().includes('dynamic') ||
                         instructions.toLowerCase().includes('passionné');

  // Greeting
  if (lowerInput.includes('bonjour') || lowerInput.includes('salut') || lowerInput.includes('hello') || lowerInput.includes('hi')) {
    if (isEnthusiastic) {
      return {
        content: language === 'fr'
          ? `Bonjour! 👋 Bienvenue chez ${shopName}! Nous sommes ravis de vous accueillir! Comment puis-je vous aider aujourd'hui? 🎉`
          : `Hello! 👋 Welcome to ${shopName}! We're thrilled to have you! How can I help you today? 🎉`
      };
    }
    return {
      content: language === 'fr'
        ? `Bonjour! 👋 Bienvenue chez ${shopName}. Comment puis-je vous aider?`
        : `Hello! 👋 Welcome to ${shopName}. How can I assist you?`
    };
  }

  // Order intent
  if (lowerInput.includes('commander') || lowerInput.includes('order') || lowerInput.includes('acheter') || lowerInput.includes('buy')) {
    return {
      content: language === 'fr'
        ? `Super choix! 🎉 Pour passer commande, j'ai besoin de quelques informations. Quel produit vous intéresse et en quelle quantité?`
        : `Great choice! 🎉 To place an order, I need some information. Which product interests you and in what quantity?`
    };
  }

  // Thanks
  if (lowerInput.includes('merci') || lowerInput.includes('thanks') || lowerInput.includes('thank')) {
    return {
      content: language === 'fr'
        ? `Merci à vous! 🙏 N'hésitez pas si vous avez d'autres questions. ${shopName} est là pour vous!`
        : `Thank you! 🙏 Don't hesitate if you have more questions. ${shopName} is here for you!`
    };
  }

  // Default response
  if (isEnthusiastic) {
    return {
      content: language === 'fr'
        ? `Excellente question! 🌟 Je suis là pour vous aider. Pouvez-vous me donner plus de détails sur ce que vous cherchez?`
        : `Excellent question! 🌟 I'm here to help. Can you give me more details about what you're looking for?`
    };
  }

  return {
    content: language === 'fr'
      ? `Je comprends! Je suis là pour vous aider. Pouvez-vous me donner plus de détails sur ce que vous cherchez?`
      : `I understand! I'm here to help. Can you give me more details about what you're looking for?`
  };
}

/**
 * Enhanced mock response generator for fallback
 */
function generateEnhancedMockResponse(
  prompt: string,
  type: 'generator' | 'copilot' | 'welcome',
  language: Language,
  userName: string
): GroqResponse {
  if (type === 'generator') {
    return generateMockSalesCopy(prompt, language);
  }

  return generateMockCopilotResponse(prompt, language, userName);
}

/**
 * Generate mock sales copy based on input
 */
function generateMockSalesCopy(input: string, language: Language): GroqResponse {
  const lowerInput = input.toLowerCase();

  // Extract price from input
  const priceMatch = input.match(/(\d+)\s*(?:f|fcfa|francs?)/i);
  const price = priceMatch ? priceMatch[1] : 'XXX';

  // Detect product type
  const keywords: Record<string, { fr: string; en: string }> = {
    chaussure: { fr: 'chaussures', en: 'shoes' },
    vetement: { fr: 'vêtements', en: 'clothes' },
    telephone: { fr: 'téléphone', en: 'phone' },
    phone: { fr: 'téléphone', en: 'phone' },
    sac: { fr: 'sac', en: 'bag' },
    livre: { fr: 'livres', en: 'books' },
    cosmetique: { fr: 'cosmétiques', en: 'cosmetics' },
    produit: { fr: 'produit', en: 'product' },
  };

  let productType = language === 'fr' ? 'Produit' : 'Product';
  for (const [key, value] of Object.entries(keywords)) {
    if (lowerInput.includes(key)) {
      productType = value[language];
      break;
    }
  }

  const copies = {
    fr: `✨ **${productType.toUpperCase()} - OFFRE EXCEPTIONNELLE !** ✨

🌟 Qualité premium garantie
💰 Prix imbattable : **${price} FCFA** seulement !
📦 Livraison rapide disponible

🎯 **Pourquoi choisir ce ${productType.toLowerCase()} ?**
✅ Matériaux de première qualité
✅ Design moderne et élégant
✅ Durable et résistant
✅ Satisfaction garantie ou remboursé

🚀 **OFFRE LIMITÉE** - Les 5 premiers clients bénéficient d'une remise de 10% !

💬 Répondez "INTERESSE" pour plus d'infos
📞 Commandez directement ici !

⏰ Ne laissez pas passer cette opportunité !`,

    en: `✨ **${productType.toUpperCase()} - EXCEPTIONAL OFFER!** ✨

🌟 Premium quality guaranteed
💰 Unbeatable price: **${price} FCFA** only!
📦 Fast delivery available

🎯 **Why choose this ${productType.toLowerCase()}?**
✅ First-quality materials
✅ Modern and elegant design
✅ Durable and resistant
✅ Satisfaction guaranteed or money back

🚀 **LIMITED OFFER** - First 5 customers get 10% off!

💬 Reply "INTERESTED" for more info
📞 Order directly here!

⏰ Don't miss this opportunity!`,
  };

  return { content: copies[language] };
}

/**
 * Generate mock copilot response with user context
 */
function generateMockCopilotResponse(input: string, language: Language, userName: string): GroqResponse {
  const lowerInput = input.toLowerCase();
  let content = '';
  let navigationTarget = '';

  // Pattern matching for different types of messages
  const greetingPatterns = language === 'fr'
    ? ['salut', 'bonjour', 'hello', 'coucou', 'hey', 'hi']
    : ['hi', 'hello', 'hey', 'howdy', 'greetings', 'salut'];

  const wellbeingPatterns = language === 'fr'
    ? ['sa va', 'ça va', 'ca va', 'comment tu vas', 'tu vas bien', 'sava']
    : ['how are you', 'how you doing', 'how are things', 'you good', 'hows it going'];

  const businessPatterns = language === 'fr'
    ? ['client', 'whatsapp', 'automatiser', 'vente', 'vendre', 'message']
    : ['client', 'customer', 'whatsapp', 'automate', 'sales', 'sell', 'message'];

  const isGreeting = greetingPatterns.some(g => lowerInput.includes(g));
  const isWellbeing = wellbeingPatterns.some(w => lowerInput.includes(w));
  const isBusiness = businessPatterns.some(b => lowerInput.includes(b));

  if (isGreeting) {
    content = language === 'fr'
      ? `Salut ${userName}! 👋 Quel plaisir de te lire! Je suis rechargé à bloc et prêt à faire exploser le chiffre d'affaires de ta boutique aujourd'hui. Qu'est-ce qu'on prépare ensemble? 🚀`
      : `Hey ${userName}! 👋 What a pleasure to hear from you! I'm fully charged and ready to skyrocket your shop's revenue today. What are we building together? 🚀`;
  } else if (isWellbeing) {
    content = language === 'fr'
      ? `Ça va super bien, ${userName}! 😊 En pleine forme! On est là pour la performance et le succès de ta boutique, rien d'autre. Dis-moi, tu veux qu'on configure tes canaux ou qu'on génère des statuts WhatsApp de feu? 🔥`
      : `I'm doing great, ${userName}! 😊 Full of energy! We're here for the performance and success of your shop, nothing less. Tell me, do you want to set up your channels or create some fire WhatsApp status updates? 🔥`;
  } else if (isBusiness) {
    content = language === 'fr'
      ? `Ah, parlons business! 💼 Pour automatiser tes ventes et envoyer tes images produits tout seul sur WhatsApp, va vite dans l'onglet 'Mon IA & Canaux'. C'est là que la magie opère! 💫`
      : `Ah, let's talk business! 💼 To automate your sales and send your product images automatically on WhatsApp, head straight to the 'My AI & Channels' tab. That's where the magic happens! 💫`;
    navigationTarget = 'ai-channels';
  } else if (lowerInput.includes('tarif') || lowerInput.includes('prix') || lowerInput.includes('plan') || lowerInput.includes('pricing')) {
    content = language === 'fr'
      ? `${userName}, tu veux voir nos tarifs? 💰 Tu es au bon endroit! On a des forfaits adaptés à tous les budgets. Du Waza Plume pour les créateurs de contenu jusqu'à l'Artillerie Lourde pour les gros business! 🚀`
      : `${userName}, you want to see our pricing? 💰 You're in the right place! We have plans for all budgets, from Waza Plume for content creators all the way to Heavy Artillery for big businesses! 🚀`;
    navigationTarget = 'pricing';
  } else if (lowerInput.includes('gener') || lowerInput.includes('statut') || lowerInput.includes('contenu')) {
    content = language === 'fr'
      ? `${userName}, tu veux créer du contenu de feu? ✨ Le générateur de messages est fait pour toi! Des scripts de vente qui convertissent, des descriptions-produits irrésistibles... Tout automatiquement! 💥`
      : `${userName}, you want to create fire content? ✨ The message generator is made for you! Sales scripts that convert, irresistible product descriptions... All automatically! 💥`;
    navigationTarget = 'generator';
  } else if (lowerInput.includes('conversation') || lowerInput.includes('message') || lowerInput.includes('chat')) {
    content = language === 'fr'
      ? `${userName}, voyons tes conversations! 📱 C'est ici que tu peux voir tous tes messages clients et gérer tes réponses automatiques. Ton IA travaille pour toi 24/7! 🤖`
      : `${userName}, let's see your conversations! 📱 Here you can see all your customer messages and manage your automatic responses. Your AI works for you 24/7! 🤖`;
    navigationTarget = 'conversations';
  } else {
    content = language === 'fr'
      ? `Bien reçu ${userName}! 🙌 C'est une super idée. Je suis ton copilote Waza AI et je suis là pour t'accompagner vers les sommets. Dis-moi précisément ce que tu veux que je fasse pour t'aider à cartonner! 🚀`
      : `Got it ${userName}! 🙌 That's a great idea. I'm your Waza AI copilot and I'm here to take you to the top. Tell me exactly what you want me to do to help you crush it! 🚀`;
  }

  if (navigationTarget) {
    content += `\n\n[NAVIGATE:${navigationTarget}]`;
  }

  return { content };
}
