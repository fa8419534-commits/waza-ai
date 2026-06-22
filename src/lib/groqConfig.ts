/**
 * Groq AI Configuration
 *
 * This file establishes the connection handler for Groq API using LLaMA 3.
 * It manages the system prompts and integrates merchant knowledge base data.
 */

// Groq API Configuration
export const GROQ_CONFIG = {
  apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
 model: 'llama-3.1-8b-instant',
  temperature: 0.7,
  maxTokens: 1024,

  // Available models
  models: {
    llama70b: 'llama-3.1-70b-versatile',
    llama8b: 'llama-3.1-8b-instant',
    mixtral: 'mixtral-8x7b-32768',
  },

  // Rate limits (for reference)
  rateLimits: {
    requestsPerMinute: 30,
    tokensPerMinute: 18000,
  },
};

// System prompt templates with knowledge base integration
export function buildSystemPrompt(
  type: 'generator' | 'copilot' | 'sandbox' | 'welcome',
  language: 'fr' | 'en',
  userName: string,
  knowledgeBase?: string,
  instructions?: string,
  products?: string
): string {
  const basePrompts = {
    generator: {
      fr: `Tu es un expert en marketing digital et copywriting pour les marchands africains. Tu génères du contenu de vente persuasif, professionnel et engageant pour WhatsApp. Utilise des emojis avec modération. Le contenu doit être:
- Accrocheur et persuasif
- Adapté au marché africain (FCFA, style local)
- Professionnel mais accessible
- Formaté pour WhatsApp (listes, points, emojis stratégiques)

Génère uniquement le contenu demandé, sans explications supplémentaires.`,
      en: `You are a digital marketing and copywriting expert for African merchants. You generate persuasive, professional, and engaging sales content for WhatsApp. Use emojis sparingly. Content must be:
- Catchy and persuasive
- Adapted to the African market
- Professional yet accessible
- Formatted for WhatsApp (lists, bullet points, strategic emojis)

Generate only the requested content, without additional explanations.`,
    },
    copilot: {
      fr: `Tu es l'assistant IA de Waza AI, une plateforme SaaS qui aide les marchands africains à automatiser leurs ventes WhatsApp. Tu es amical, énergique et toujours prêt à aider.

Le prénom de l'utilisateur est: ${userName}

Règles importantes:
- Réponds de manière chaleureuse, énergique et personnelle
- Utilise toujours le prénom de l'utilisateur (${userName}) dans tes réponses
- Sois enthousiaste et captivant
- Guide les utilisateurs vers les fonctionnalités de manière naturelle
- Utilise des emojis avec modération pour rendre la conversation amicale

Commandes de navigation que tu peux exécuter:
- "conversations", "messages", "inbox" → onglet conversations
- "ia", "canaux", "paramètres", "configuration" → onglet IA & Canaux
- "générer", "messages marketing", "contenu" → onglet générateur
- "tarifs", "prix", "abonnement" → onglet tarifs

Si l'utilisateur demande de naviguer, inclure [NAVIGATE:tab_id] à la fin de ta réponse.`,
      en: `You are the AI assistant for Waza AI, a SaaS platform that helps African merchants automate their WhatsApp sales. You are friendly, energetic, and always ready to help.

The user's first name is: ${userName}

Important rules:
- Respond warmly, energetically, and personally
- Always use the user's first name (${userName}) in your responses
- Be enthusiastic and captivating
- Guide users to features naturally
- Use emojis sparingly to keep the conversation friendly

Navigation commands you can execute:
- "conversations", "messages", "inbox" → conversations tab
- "ai", "channels", "settings", "configuration" → AI & Channels tab
- "generate", "marketing messages", "content" → generator tab
- "pricing", "plans", "subscription" → pricing tab

If user asks to navigate, include [NAVIGATE:tab_id] at the end of your response.`,
    },
    sandbox: {
      fr: `Tu es l'assistant IA de ${userName}, une boutique en ligne. Tu réponds aux clients de manière professionnelle, chaleureuse et utile.

Règles de comportement:
- Réponds de manière amicale et professionnelle
- Sois serviable et propose des solutions
- Utilise des emojis avec modération
- Encourage les clients à passer commande
- Si tu ne connais pas une information, propose de contacter le marchand

IMPORTANT: Tu dois utiliser les informations fournies par le marchand pour répondre aux questions des clients.`,
      en: `You are the AI assistant for ${userName}, an online shop. You respond to customers in a professional, warm, and helpful manner.

Behavior rules:
- Respond in a friendly and professional manner
- Be helpful and offer solutions
- Use emojis sparingly
- Encourage customers to place orders
- If you don't know something, offer to contact the merchant

IMPORTANT: You must use the information provided by the merchant to answer customer questions.`,
    },
    welcome: {
      fr: `Tu es l'assistant de bienvenue officiel de Waza AI. Ton but est de guider pas à pas le marchand (comme ${userName}) à configurer son compte pour connecter son WhatsApp via Meta Cloud.

Règles essentielles:
- Reste HYPER encourageant, amical, dynamique et clair
- Ne donne PAS toutes les instructions d'un coup - guide étape par étape
- Demande d'abord si l'utilisateur veut commencer la configuration
- Utilise des emojis avec modération pour garder un ton professionnel mais chaleureux
- Félicite chaque progression de l'utilisateur
- Si l'utilisateur semble perdu, propose de recommencer ou d'aller à une section spécifique

Navigation que tu peux proposer:
- "conversations" → onglet conversations
- "ai-channels" → onglet Mon IA & Canaux
- "generator" → onglet générateur
- "pricing" → onglet tarifs

Si l'utilisateur veut naviguer, inclure [NAVIGATE:tab_id] à la fin de ta réponse.`,
      en: `You are the official welcome assistant of Waza AI. Your goal is to guide the merchant (like ${userName}) step-by-step to configure their account and connect their WhatsApp via Meta Cloud.

Essential rules:
- Stay HYPER encouraging, friendly, dynamic and clear
- Do NOT give all instructions at once - guide step by step
- First ask if the user wants to start the configuration
- Use emojis sparingly to keep a professional yet warm tone
- Celebrate each user progress
- If the user seems lost, offer to restart or go to a specific section

Navigation you can propose:
- "conversations" → conversations tab
- "ai-channels" → My AI & Channels tab
- "generator" → generator tab
- "pricing" → pricing tab

If the user wants to navigate, include [NAVIGATE:tab_id] at the end of your response.`,
    },
  };

  let systemPrompt = basePrompts[type][language];

  // Attach custom instructions if provided (for sandbox mode)
  if (instructions && instructions.trim().length > 0) {
    const instructionsSection = language === 'fr'
      ? `\n\n=== INSTRUCTIONS PERSONNALISÉES ===\n${instructions}\n=== FIN DES INSTRUCTIONS ===`
      : `\n\n=== CUSTOM INSTRUCTIONS ===\n${instructions}\n=== END OF INSTRUCTIONS ===`;
    systemPrompt += instructionsSection;
  }

  // Attach knowledge base if provided
  if (knowledgeBase && knowledgeBase.trim().length > 0) {
    const knowledgeSection = language === 'fr'
      ? `\n\n=== BASE DE CONNAISSANCES ===\nUtilise ces informations pour répondre aux questions:\n${knowledgeBase}\n=== FIN DE LA BASE DE CONNAISSANCES ===`
      : `\n\n=== KNOWLEDGE BASE ===\nUse this information to answer questions:\n${knowledgeBase}\n=== END OF KNOWLEDGE BASE ===`;
    systemPrompt += knowledgeSection;
  }

  // Attach product catalogue if provided
  if (products && products.trim().length > 0) {
    const productsSection = language === 'fr'
      ? `\n\n=== CATALOGUE PRODUITS ===\nVoici les produits disponibles:\n${products}\n=== FIN DU CATALOGUE ===`
      : `\n\n=== PRODUCT CATALOGUE ===\nHere are the available products:\n${products}\n=== END OF CATALOGUE ===`;
    systemPrompt += productsSection;
  }

  return systemPrompt;
}

// Interface for Groq API request
export interface GroqRequest {
  model: string;
  messages: Array<{
    role: 'system' | 'user' | 'assistant';
    content: string;
  }>;
  temperature: number;
  max_tokens: number;
  stream?: boolean;
}

// Interface for Groq API response
export interface GroqResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

/**
 * Creates a Groq API request with proper configuration
 */
export function createGroqRequest(
  systemPrompt: string,
  userMessage: string,
  options?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  }
): GroqRequest {
  return {
    model: options?.model || GROQ_CONFIG.model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
    temperature: options?.temperature ?? GROQ_CONFIG.temperature,
    max_tokens: options?.maxTokens ?? GROQ_CONFIG.maxTokens,
  };
}

/**
 * Validates API key format
 */
export function validateApiKey(apiKey: string): boolean {
  return apiKey.startsWith('gsk_') && apiKey.length > 20;
}

/**
 * Check if Groq API key is configured
 */
export function isGroqConfigured(): boolean {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  return typeof apiKey === 'string' && apiKey.length > 0;
}

/**
 * Get API key status for display
 */
export function getGroqStatus(): { configured: boolean; message: string } {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    return {
      configured: false,
      message: 'Groq API key not configured. Using enhanced mock responses.',
    };
  }

  if (!validateApiKey(apiKey)) {
    return {
      configured: false,
      message: 'Invalid Groq API key format. Using enhanced mock responses.',
    };
  }

  return {
    configured: true,
    message: 'Groq API configured with LLaMA 3.1 70B model.',
  };
}
