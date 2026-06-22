import type { SubscriptionPlan, Translations } from './types.ts';

export const translations: Translations = {
  // Header
  appName: { fr: 'Waza AI', en: 'Waza AI' },
  language: { fr: 'FR', en: 'EN' },

  // Landing
  heroTitle: {
    fr: 'Automatisez vos ventes WhatsApp avec l\'IA',
    en: 'Automate your WhatsApp sales with AI'
  },
  heroSubtitle: {
    fr: 'Générez du contenu marketing, gérez vos clients et boostez vos ventes - le tout en un seul endroit.',
    en: 'Generate marketing content, manage your clients and boost your sales - all in one place.'
  },
  getStarted: { fr: 'Commencer gratuitement', en: 'Get Started for Free' },
  learnMore: { fr: 'En savoir plus', en: 'Learn More' },
  poweredByAI: { fr: 'Propulsé par l\'IA', en: 'Powered by AI' },
  signInToSee: { fr: 'Connectez-vous pour voir le tableau de bord', en: 'Sign in to see the dashboard' },
  powerfulFeatures: { fr: 'Fonctionnalités puissantes', en: 'Powerful Features' },
  everythingNeeded: { fr: 'Tout ce dont vous avez besoin pour automatiser vos ventes', en: 'Everything you need to automate your sales' },
  whatCustomersSay: { fr: 'Ce que disent nos clients', en: 'What our customers say' },
  readyToBoost: { fr: 'Prêt à propulser vos ventes?', en: 'Ready to boost your sales?' },
  startFreeToday: { fr: 'Commencez gratuitement aujourd\'hui. Pas de carte de crédit requise.', en: 'Start free today. No credit card required.' },
  allRightsReserved: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },

  // Auth
  login: { fr: 'Connexion', en: 'Login' },
  register: { fr: 'Inscription', en: 'Sign Up' },
  loginAction: { fr: 'Se connecter', en: 'Log in' },
  registerAction: { fr: 'S\'inscrire', en: 'Sign up' },
 fullName: { fr: 'Nom complet', en: 'Full Name' },
  shopName: { fr: 'Nom de la boutique', en: 'Shop Name' },
  email: { fr: 'Adresse email', en: 'Email Address' },
  password: { fr: 'Mot de passe', en: 'Password' },
  confirmPassword: { fr: 'Confirmer le mot de passe', en: 'Confirm Password' },
  agreeTerms: {
    fr: 'J\'accepte les Conditions d\'utilisation et la Politique de confidentialité',
    en: 'I agree to the Terms of Service and Privacy Policy'
  },
  termsOfService: { fr: 'Conditions d\'utilisation', en: 'Terms of Service' },
  privacyPolicy: { fr: 'Politique de confidentialité', en: 'Privacy Policy' },
  noAccount: { fr: 'Pas encore de compte ?', en: "Don't have an account?" },
  hasAccount: { fr: 'Déjà un compte ?', en: 'Already have an account?' },

  // Dashboard
  welcomeMessage: {
    fr: 'Bienvenue {name} ! Aujourd\'hui est une excellente journée pour propulser {shop} vers le succès!',
    en: 'Welcome {name}! Today is an excellent day to propel {shop} to success!'
  },
  coreValues: { fr: 'Performance & Succès', en: 'Performance & Success' },
  needCustomAutomation: { fr: 'Besoin d\'une automatisation sur-mesure ou d\'une application personnalisée ?', en: 'Need custom automation or a personalized application?' },
  contactOurTeam: { fr: 'Contacter notre équipe', en: 'Contact our team' },
  conversationsLabel: { fr: 'Conversations', en: 'Conversations' },
  poweredBy: { fr: 'Propulsé par', en: 'Powered by' },

  // Tabs
  tabConversations: { fr: 'Conversations', en: 'Conversations' },
  tabAiChannels: { fr: 'Mon IA & Canaux', en: 'My AI & Channels' },
  tabGenerator: { fr: 'Générateur de messages', en: 'Message Generator' },
  tabPricing: { fr: 'Tarifs & Compteur', en: 'Pricing & Counter' },
  tabAdmin: { fr: 'Administrateur', en: 'Admin' },

  // Features
  featureAutoConversations: { fr: 'Conversations Automatisées', en: 'Automated Conversations' },
  featureAutoConversationsDesc: { fr: 'L\'IA répond automatiquement à vos clients 24/7 sur WhatsApp', en: 'AI automatically responds to your customers 24/7 on WhatsApp' },
  featureConversationalAI: { fr: 'IA Conversationnelle', en: 'Conversational AI' },
  featureConversationalAIDesc: { fr: 'Une IA intelligente qui comprend vos produits et services', en: 'Intelligent AI that understands your products and services' },
  featureDashboard: { fr: 'Tableau de Bord Complet', en: 'Complete Dashboard' },
  featureDashboardDesc: { fr: 'Gérez tous vos canaux de vente depuis une seule interface', en: 'Manage all your sales channels from a single interface' },
  featureOmnichannel: { fr: 'Multicanal', en: 'Omnichannel' },
  featureOmnichannelDesc: { fr: 'WhatsApp, Instagram, Messenger et Chat Web intégrés', en: 'WhatsApp, Instagram, Messenger and Web Chat integrated' },
  featureSecure: { fr: 'Sécurisé', en: 'Secure' },
  featureSecureDesc: { fr: 'Vos données sont protégées avec un chiffrement de bout en bout', en: 'Your data is protected with end-to-end encryption' },
  featureMobileFirst: { fr: 'Mobile First', en: 'Mobile First' },
  featureMobileFirstDesc: { fr: 'Interface optimisée pour smartphones et tablettes', en: 'Interface optimized for smartphones and tablets' },

  // Testimonials
  testimonial1Name: { fr: 'Aminata D.', en: 'Aminata D.' },
  testimonial1Shop: { fr: 'Boutique Fashion Dakar', en: 'Boutique Fashion Dakar' },
  testimonial1Text: { fr: 'Waza AI a transformé ma boutique. Je reçois des commandes même pendant mon sommeil!', en: 'Waza AI transformed my shop. I receive orders even while I sleep!' },
  testimonial2Name: { fr: 'Mamadou K.', en: 'Mamadou K.' },
  testimonial2Shop: { fr: 'Tech Store Abidjan', en: 'Tech Store Abidjan' },
  testimonial2Text: { fr: 'L\'IA répond mieux que moi à mes clients. Incroyable!', en: 'The AI responds better than me to my customers. Incredible!' },
  testimonial3Name: { fr: 'Fatou S.', en: 'Fatou S.' },
  testimonial3Shop: { fr: 'Cosmétiques Bamako', en: 'Cosmétiques Bamako' },
  testimonial3Text: { fr: 'Mes ventes ont triplé depuis que j\'utilise Waza AI.', en: 'My sales have tripled since I started using Waza AI.' },

  // Quick Suggestions
  quickSuggestions: { fr: 'Suggestions rapides:', en: 'Quick suggestions:' },
  helpSetup: { fr: 'Aide configuration', en: 'Help with setup' },
  helpSetupAction: { fr: 'Aide-moi à configurer mon IA', en: 'Help me set up my AI' },
  myConversations: { fr: 'Mes conversations', en: 'My conversations' },
  myConversationsAction: { fr: 'Montre-moi mes conversations', en: 'Show me my conversations' },
  generateMessage: { fr: 'Générer message', en: 'Generate message' },
  generateMessageAction: { fr: 'Aide-moi à créer un message de vente', en: 'Help me create a sales message' },
  viewPricing: { fr: 'Voir les tarifs', en: 'View pricing' },
  viewPricingAction: { fr: 'Montre-moi les tarifs', en: 'Show me the pricing' },

  // Copilot
  openAssistant: { fr: 'Ouvrir l\'assistant', en: 'Open assistant' },

  // Conversations
  inbox: { fr: 'Boîte de réception', en: 'Inbox' },
  aiActive: { fr: 'IA Active', en: 'AI Active' },
  manual: { fr: 'Manuel', en: 'Manual' },
  typeMessage: { fr: 'Tapez votre message...', en: 'Type your message...' },
  send: { fr: 'Envoyer', en: 'Send' },

  // AI & Channels
  channels: { fr: 'Canaux', en: 'Channels' },
  whatsapp: { fr: 'WhatsApp', en: 'WhatsApp' },
  instagram: { fr: 'Instagram Direct', en: 'Instagram Direct' },
  messenger: { fr: 'Facebook Messenger', en: 'Facebook Messenger' },
  websiteWidget: { fr: 'Widget Live Chat', en: 'Live Chat Widget' },
  connected: { fr: 'Connecté', en: 'Connected' },
  notConnected: { fr: 'Non connecté', en: 'Not Connected' },
  comingSoon: { fr: 'Bientôt disponible', en: 'Coming Soon' },
  phoneNumberId: { fr: 'Phone Number ID', en: 'Phone Number ID' },
  wabaId: { fr: 'WABA ID', en: 'WABA ID' },
  accessToken: { fr: 'Permanent Access Token', en: 'Permanent Access Token' },
  webhookUrl: { fr: 'URL Webhook Waza AI', en: 'Waza AI Webhook URL' },
  verificationToken: { fr: 'Token de vérification', en: 'Verification Token' },
  copyToClipboard: { fr: 'Copier', en: 'Copy' },
  copied: { fr: 'Copié!', en: 'Copied!' },

  // QR Code
  qrCodeTitle: { fr: 'Code QR & Lien', en: 'QR Code & Link' },
  qrCodeSubtitle: {
    fr: 'Partagez ce code pour que vos clients puissent démarrer une conversation',
    en: 'Share this code so your customers can start a conversation'
  },

  // Knowledge Base
  knowledgeBaseTitle: { fr: 'Instructions de mon IA / Base de connaissances', en: 'My AI Instructions / Knowledge Base' },
  knowledgeBasePlaceholder: {
    fr: 'Décrivez vos prix, délais de livraison, horaires, ou toute information que l\'IA doit connaître...',
    en: 'Describe your prices, delivery times, schedules, or any information the AI should know...'
  },
  dictation: { fr: 'Dicter avec le micro', en: 'Dictate with Microphone' },
  save: { fr: 'Enregistrer', en: 'Save' },

  // Catalogue
  catalogueTitle: { fr: 'Mon Catalogue Produits', en: 'My Product Catalogue' },
  catalogueSubtitle: {
    fr: 'L\'IA utilisera ces produits pour répondre aux questions des clients',
    en: 'The AI will use these products to answer customer questions'
  },
  addProduct: { fr: 'Ajouter un produit', en: 'Add Product' },
  productTitle: { fr: 'Titre du produit', en: 'Product Title' },
  productPrice: { fr: 'Prix', en: 'Price' },
  locked: { fr: 'Verrouillé', en: 'Locked' },
  upgradeToUnlock: { fr: 'Passez à {plan} pour débloquer', en: 'Upgrade to {plan} to unlock' },

  // Auto Reminder
  autoReminder: { fr: 'Relance automatique après 24h', en: 'Automatic follow-up after 24h' },
  reminderTemplate: { fr: 'Modèle de message de relance', en: 'Follow-up message template' },

  // Voice Simulator
  voiceSimulatorTitle: { fr: 'Simulateur de notes vocales', en: 'Voice Notes Simulator' },
  playVoice: { fr: 'Écouter', en: 'Play' },
  transcription: { fr: 'Transcription', en: 'Transcription' },
  aiReply: { fr: 'Réponse IA générée', en: 'Generated AI Reply' },

  // BYOK
  byokTitle: { fr: 'Clé API personnalisée', en: 'Custom API Key' },
  byokSubtitle: {
    fr: 'Utilisez votre propre clé OpenAI ou Gemini pour des réponses plus avancées',
    en: 'Use your own OpenAI or Gemini key for more advanced responses'
  },
  apiKeyPlaceholder: { fr: 'sk-...', en: 'sk-...' },

  // Generator
  generatorTitle: { fr: 'Générateur de messages IA', en: 'AI Message Generator' },
  salesPitch: { fr: 'Discours de vente', en: 'Sales Pitch' },
  productDescription: { fr: 'Description de produit', en: 'Product Description' },
  statusUpdate: { fr: 'Statut WhatsApp', en: 'WhatsApp Status' },
  generate: { fr: 'Générer', en: 'Generate' },
  generating: { fr: 'Génération en cours...', en: 'Generating...' },
  inspirationTitle: { fr: 'Exemples inspirants', en: 'Inspiring Examples' },

  // Pricing
  currentUsage: { fr: 'Utilisation actuelle', en: 'Current Usage' },
  conversationsUsed: { fr: 'conversations ce mois', en: 'conversations this month' },
  limitReached: {
    fr: 'Limite atteinte! Mettez à niveau votre plan pour continuer.',
    en: 'Limit reached! Upgrade your plan to continue.'
  },
  currentPlan: { fr: 'Plan actuel', en: 'Current Plan' },
  upgrade: { fr: 'Mettre à niveau', en: 'Upgrade' },
  perMonth: { fr: '/mois', en: '/mo' },
  conversationsPerMonth: { fr: 'conv/mois', en: 'conv/mo' },

  // Admin
  adminTitle: { fr: 'Panneau d\'administration', en: 'Admin Panel' },
  registeredShops: { fr: 'Boutiques inscrites', en: 'Registered Shops' },
  shopNameCol: { fr: 'Nom de la boutique', en: 'Shop Name' },
  emailCol: { fr: 'Email', en: 'Email' },
  planCol: { fr: 'Plan', en: 'Plan' },
  conversationsCol: { fr: 'Conversations', en: 'Conversations' },
  actionsCol: { fr: 'Actions', en: 'Actions' },
  changePlan: { fr: 'Changer le plan', en: 'Change Plan' },

  // Copilot
  copilotTitle: { fr: 'Assistant IA Waza', en: 'Waza AI Copilot' },
  copilotPlaceholder: { fr: 'Posez-moi une question...', en: 'Ask me a question...' },
  copilotWelcome: {
    fr: 'Salut! Je suis votre assistant Waza AI. Comment puis-je vous aider aujourd\'hui?',
    en: 'Hi! I\'m your Waza AI assistant. How can I help you today?'
  },

  // General
  loading: { fr: 'Chargement...', en: 'Loading...' },
  error: { fr: 'Erreur', en: 'Error' },
  success: { fr: 'Succès', en: 'Success' },
  cancel: { fr: 'Annuler', en: 'Cancel' },
  close: { fr: 'Fermer', en: 'Close' },
  logout: { fr: 'Déconnexion', en: 'Log Out' },
};

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'decouverte',
    name: 'Waza Découverte',
    nameEn: 'Waza Discovery',
    price: 0,
    conversationLimit: 20,
    features: [
      '5 jours d\'essai gratuit',
      '20 messages totaux',
      'Test complet automation + générateur',
    ],
    featuresEn: [
      '5 days free trial',
      '20 total messages',
      'Full test of automation + generator',
    ],
    locked: false,
  },
  {
    id: 'plume',
    name: 'Waza Plume',
    nameEn: 'Waza Plume',
    price: 3000,
    conversationLimit: 0,
    features: [
      'Générateur IA en illimité',
      'Pas de canaux WhatsApp',
      'Idéal pour le marketing seul',
    ],
    featuresEn: [
      'Unlimited AI Generator',
      'No WhatsApp channels',
      'Ideal for marketing only',
    ],
    locked: false,
  },
  {
    id: 'starter',
    name: 'Starter',
    nameEn: 'Starter',
    price: 5000,
    conversationLimit: 1000,
    features: [
      '1 canal WhatsApp connecté',
      'IA Text illimité',
      'Pas de catalogue produits',
    ],
    featuresEn: [
      '1 WhatsApp channel connected',
      'Unlimited Text AI',
      'No product catalogue',
    ],
    locked: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    nameEn: 'Pro',
    price: 10000,
    conversationLimit: 1000,
    features: [
      '1 canal + Base de connaissances',
      'IA Text illimité',
      'Support prioritaire',
    ],
    featuresEn: [
      '1 channel + Knowledge Base',
      'Unlimited Text AI',
      'Priority support',
    ],
    locked: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    nameEn: 'Premium',
    price: 15000,
    conversationLimit: 1000,
    features: [
      'Multi-canal (WhatsApp + Instagram)',
      'Catalogue digital débloqué',
      'IA Multimédia + Images',
    ],
    featuresEn: [
      'Multi-channel (WhatsApp + Instagram)',
      'Digital catalogue unlocked',
      'Multimedia AI + Images',
    ],
    locked: false,
  },
  {
    id: 'artillerie',
    name: 'Artillerie Lourde',
    nameEn: 'Heavy Artillery',
    price: 20000,
    conversationLimit: 1000,
    features: [
      'Tout illimité',
      'Support VIP 24/7 par Dawoud Digital Lab',
      'Accès API avancé',
    ],
    featuresEn: [
      'Everything unlimited',
      'VIP 24/7 support by Dawoud Digital Lab',
      'Advanced API access',
    ],
    locked: false,
  },
];
