import { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  Instagram,
  Facebook,
  Globe,
  Check,
  Copy,
  QrCode,
  Link as LinkIcon,
  Mic,
  Play,
  Pause,
  Lock,
  Save,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Settings,
  BookOpen,
  Send,
  Bot,
  RefreshCw,
  Smartphone,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth.tsx';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { useToast } from './Toast.tsx';
import { generateMockQRCode, getWebhookUrl, getVerificationToken, copyToClipboard, generateId } from '../utils.ts';
import {
  saveKnowledgeBase,
  getKnowledgeBase as loadKnowledgeBase,
  saveAIInstructions,
  getAIInstructions,
  saveAITone,
  getAITone,
  saveWhatsAppConfig,
  getWhatsAppConfig,
  saveAutoReminder,
  getAutoReminder,
  saveReminderTemplate,
  getReminderTemplate,
  saveProducts,
  getProducts,
  generateSandboxResponse,
} from '../lib/groqEngine.ts';

interface Product {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
}

export function AIChannelsTab() {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [copied, setCopied] = useState<string | null>(null);
  const [showToken, setShowToken] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [isDownloadingQRCode, setIsDownloadingQRCode] = useState(false);
  const [uploadingProductId, setUploadingProductId] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // AI Instructions state (always accessible)
  const [aiInstructions, setAiInstructions] = useState(() => getAIInstructions());
  const [aiTone, setAiTone] = useState(() => getAITone());

  // Knowledge Base state (locked for certain plans) - loaded from storage
  const [knowledgeBase, setKnowledgeBase] = useState(() => loadKnowledgeBase());

  // Load all saved data on mount
  useEffect(() => {
    const storedKnowledge = loadKnowledgeBase();
    if (storedKnowledge) setKnowledgeBase(storedKnowledge);

    const storedInstructions = getAIInstructions();
    if (storedInstructions) setAiInstructions(storedInstructions);

    const storedTone = getAITone();
    if (storedTone) setAiTone(storedTone);

    const storedWhatsapp = getWhatsAppConfig();
    setWhatsappConfig(storedWhatsapp);

    const storedReminder = getAutoReminder();
    setAutoReminder(storedReminder);

    const storedTemplate = getReminderTemplate();
    if (storedTemplate) setReminderTemplate(storedTemplate);

    const storedProducts = getProducts();
    if (storedProducts.length > 0) {
      setProducts(prev => {
        const merged = [...prev];
        storedProducts.forEach((p, i) => {
          if (i < merged.length) {
            merged[i] = { ...merged[i], ...p };
          }
        });
        return merged;
      });
    }
  }, []);

  // Product catalogue state
  const [products, setProducts] = useState<Product[]>([
    { id: '1', title: 'Nike Air Max', price: '45,000', imageUrl: '' },
    { id: '2', title: 'Adidas Ultraboost', price: '50,000', imageUrl: '' },
    { id: '3', title: 'Puma RS-X', price: '35,000', imageUrl: '' },
    { id: '4', title: '', price: '', imageUrl: '' },
    { id: '5', title: '', price: '', imageUrl: '' },
    { id: '6', title: '', price: '', imageUrl: '' },
  ]);

  // WhatsApp config
  const [whatsappConfig, setWhatsappConfig] = useState({ phoneId: '', wabaId: '', accessToken: '' });

  const [autoReminder, setAutoReminder] = useState(false);
  const [reminderTemplate, setReminderTemplate] = useState('');
  const [byokApiKey, setByokApiKey] = useState('');

  const [voiceTranscript] = useState(
    language === 'fr'
      ? 'Bonjour, je voudrais commander deux paires de chaussures Nike en taille 42.'
      : 'Hello, I would like to order two pairs of Nike shoes in size 42.'
  );
  const [aiGeneratedReply, setAiGeneratedReply] = useState('');
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);

  const webhookUrl = user ? getWebhookUrl(user.id) : '';
  const verificationToken = getVerificationToken();
  const qrCode = generateMockQRCode('+221771234567');

  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopied(id);
    showToast(language === 'fr' ? 'Copié dans le presse-papier!' : 'Copied to clipboard!', 'success');
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSave = (section: string, saveFunction?: () => void) => {
    if (saveFunction) saveFunction();
    showToast(language === 'fr' ? `${section} enregistré avec succès!` : `${section} saved successfully!`, 'success');
  };

  const handleUpgradePlaceholder = () => {
    setUpgradeModalOpen(true);
    showToast(
      language === 'fr'
        ? 'Cette fonctionnalité sera disponible prochainement.'
        : 'This feature will be available soon.',
      'info'
    );
  };

  const handleDownloadQRCode = () => {
    setIsDownloadingQRCode(true);
    try {
      const link = document.createElement('a');
      link.href = qrCode;
      link.download = 'waza-ai-qr-code.svg';
      link.click();
      showToast(language === 'fr' ? 'QR code téléchargé' : 'QR code downloaded', 'success');
    } catch {
      showToast(language === 'fr' ? 'Impossible de télécharger le QR code' : 'Unable to download the QR code', 'error');
    } finally {
      setIsDownloadingQRCode(false);
    }
  };

  const handleImageUpload = (productId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast(language === 'fr' ? 'Veuillez choisir une image valide.' : 'Please choose a valid image.', 'error');
      return;
    }

    setUploadingProductId(productId);
    const reader = new FileReader();
    reader.onload = () => {
      const imageUrl = typeof reader.result === 'string' ? reader.result : '';
      setProducts(prev => prev.map(product =>
        product.id === productId ? { ...product, imageUrl } : product
      ));
      setUploadingProductId(null);
      showToast(language === 'fr' ? 'Image ajoutée avec succès' : 'Image added successfully', 'success');
    };
    reader.onerror = () => {
      setUploadingProductId(null);
      showToast(language === 'fr' ? 'Échec du chargement de l’image' : 'Failed to load the image', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleProductUpdate = (id: string, field: 'title' | 'price', value: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  // Save products when they change
  useEffect(() => {
    const validProducts = products
      .filter(p => p.title || p.price)
      .map(p => ({ title: p.title, price: p.price }));
    if (validProducts.length > 0) {
      saveProducts(validProducts);
    }
  }, [products]);

  // Plan-based locking
  const isPlume = user?.subscriptionPlan === 'plume';
  const isDecouverte = user?.subscriptionPlan === 'decouverte';
  const isStarter = user?.subscriptionPlan === 'starter' || isPlume || isDecouverte;

  // Knowledge base locked for Starter and Plume plans
  const isKnowledgeBaseLocked = isStarter;
  // Catalogue locked for Starter and Plume plans
  const isCatalogueLocked = isStarter;

  // Assistant Sandbox Testing State
  const [sandboxMessages, setSandboxMessages] = useState<Array<{ id: string; role: 'user' | 'assistant'; content: string }>>([]);
  const [sandboxInput, setSandboxInput] = useState('');
  const [sandboxLoading, setSandboxLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Generate welcome message based on instructions
  useEffect(() => {
    const welcomeMessage = language === 'fr'
      ? `Bonjour! 👋 Je suis l'assistant virtuel de ${user?.shopName || 'votre boutique'}. Comment puis-je vous aider aujourd'hui?`
      : `Hello! 👋 I'm the virtual assistant of ${user?.shopName || 'your shop'}. How can I help you today?`;

    setSandboxMessages([{ id: generateId(), role: 'assistant', content: welcomeMessage }]);
  }, [language, user?.shopName]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [sandboxMessages]);

  // Handle sandbox message send with real Groq AI
  const handleSandboxSend = async () => {
    if (!sandboxInput.trim() || sandboxLoading) return;

    const userMessage = sandboxInput.trim();
    setSandboxInput('');
    setSandboxMessages(prev => [...prev, { id: generateId(), role: 'user', content: userMessage }]);
    setSandboxLoading(true);

    try {
      // Use actual Groq AI with instructions, knowledge base, and products
      const response = await generateSandboxResponse(userMessage, language, user?.shopName || 'Ma Boutique');
      setSandboxMessages(prev => [...prev, { id: generateId(), role: 'assistant', content: response.content }]);
    } catch (error) {
      console.error('Sandbox error:', error);
      setSandboxMessages(prev => [...prev, {
        id: generateId(),
        role: 'assistant',
        content: language === 'fr'
          ? 'Désolé, une erreur est survenue. Veuillez réessayer.'
          : 'Sorry, an error occurred. Please try again.'
      }]);
    } finally {
      setSandboxLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Channels */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {t('channels')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* WhatsApp */}
          <div className="p-4 rounded-xl border border-gray-100 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-whatsapp-green/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-whatsapp-green" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">WhatsApp</span>
              </div>
              <span className="badge-active">{t('connected')}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {language === 'fr' ? 'Connecté à l\'API Meta Cloud' : 'Connected to Meta Cloud API'}
            </p>
          </div>

          {/* Instagram */}
          <div className="p-4 rounded-xl border border-gray-100 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-pink-600" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Instagram</span>
              </div>
              <span className="badge-coming-soon">{t('comingSoon')}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {language === 'fr' ? 'Intégration en cours' : 'Integration in progress'}
            </p>
          </div>

          {/* Messenger */}
          <div className="p-4 rounded-xl border border-gray-100 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <Facebook className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Messenger</span>
              </div>
              <span className="badge-coming-soon">{t('comingSoon')}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {language === 'fr' ? 'Intégration en cours' : 'Integration in progress'}
            </p>
          </div>

          {/* Website Widget */}
          <div className="p-4 rounded-xl border border-gray-100 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-purple-600" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Widget</span>
              </div>
              <span className="badge-coming-soon">{t('comingSoon')}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {language === 'fr' ? 'Chat en direct' : 'Live chat'}
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp Configuration */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {language === 'fr' ? 'Configuration WhatsApp / Meta Cloud API' : 'WhatsApp / Meta Cloud API Configuration'}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('phoneNumberId')}
              </label>
              <input
                type="text"
                value={whatsappConfig.phoneId}
                onChange={(e) => setWhatsappConfig({ ...whatsappConfig, phoneId: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm"
                placeholder="123456789012345"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('wabaId')}
              </label>
              <input
                type="text"
                value={whatsappConfig.wabaId}
                onChange={(e) => setWhatsappConfig({ ...whatsappConfig, wabaId: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm"
                placeholder="987654321098765"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('accessToken')}
              </label>
              <div className="relative">
                <input
                  type={showToken ? 'text' : 'password'}
                  value={whatsappConfig.accessToken}
                  onChange={(e) => setWhatsappConfig({ ...whatsappConfig, accessToken: e.target.value })}
                  className="w-full px-4 py-2.5 pr-10 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm"
                  placeholder="EAAxxxxxxxxxx..."
                />
                <button
                  type="button"
                  onClick={() => setShowToken(!showToken)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('webhookUrl')}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={webhookUrl}
                  readOnly
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-100 dark:bg-whatsapp-dark text-gray-600 dark:text-gray-400 text-sm"
                />
                <button
                  onClick={() => handleCopy(webhookUrl, 'webhook')}
                  className="p-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
                >
                  {copied === 'webhook' ? <Check className="w-4 h-4 text-whatsapp-green" /> : <Copy className="w-4 h-4 text-gray-500" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('verificationToken')}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={verificationToken}
                  readOnly
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-100 dark:bg-whatsapp-dark text-gray-600 dark:text-gray-400 text-sm"
                />
                <button
                  onClick={() => handleCopy(verificationToken, 'token')}
                  className="p-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
                >
                  {copied === 'token' ? <Check className="w-4 h-4 text-whatsapp-green" /> : <Copy className="w-4 h-4 text-gray-500" />}
                </button>
              </div>
            </div>
            <button
              onClick={() => {
                saveWhatsAppConfig(whatsappConfig);
                handleSave(language === 'fr' ? 'Configuration WhatsApp' : 'WhatsApp Configuration');
              }}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {t('save')}
            </button>
          </div>
        </div>
      </div>

      {/* QR Code & Link */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {t('qrCodeTitle')}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {t('qrCodeSubtitle')}
        </p>
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="w-48 h-48 bg-white p-4 rounded-xl border border-gray-100 dark:border-whatsapp-dark-border">
            <img src={qrCode} alt="QR Code" className="w-full h-full" />
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {language === 'fr' ? 'Lien wa.me' : 'wa.me link'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value="https://wa.me/221771234567?text=Bonjour!"
                  readOnly
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-100 dark:bg-whatsapp-dark text-gray-600 dark:text-gray-400 text-sm"
                />
                <button
                  onClick={() => handleCopy('https://wa.me/221771234567?text=Bonjour!', 'link')}
                  className="p-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors"
                >
                  {copied === 'link' ? <Check className="w-4 h-4 text-whatsapp-green" /> : <LinkIcon className="w-4 h-4 text-gray-500" />}
                </button>
              </div>
            </div>
            <button
              onClick={handleDownloadQRCode}
              disabled={isDownloadingQRCode}
              className="btn-secondary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <QrCode className="w-4 h-4" />
              {isDownloadingQRCode
                ? (language === 'fr' ? 'Téléchargement...' : 'Downloading...')
                : (language === 'fr' ? 'Télécharger QR Code' : 'Download QR Code')}
            </button>
          </div>
        </div>
      </div>

      {/* CARD A: AI Instructions (Always accessible) */}
      <div className="card p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-whatsapp-green/10 flex items-center justify-center">
            <Settings className="w-6 h-6 text-whatsapp-green" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {language === 'fr' ? 'Instructions de l\'IA' : 'AI Instructions'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {language === 'fr'
                ? 'Définissez le ton, le style et les objectifs de vente de votre assistant IA'
                : 'Define the tone, style, and sales goals of your AI assistant'}
            </p>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {language === 'fr' ? 'Ton de l\'assistant' : 'Assistant Tone'}
            </label>
            <select
              value={aiTone}
              onChange={(e) => setAiTone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm"
            >
              <option value="professional">{language === 'fr' ? 'Professionnel' : 'Professional'}</option>
              <option value="friendly">{language === 'fr' ? 'Amical' : 'Friendly'}</option>
              <option value="casual">{language === 'fr' ? 'Décontracté' : 'Casual'}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {language === 'fr' ? 'Instructions personnalisées' : 'Custom Instructions'}
            </label>
            <textarea
              value={aiInstructions}
              onChange={(e) => setAiInstructions(e.target.value)}
              rows={5}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm resize-none"
              placeholder={
                language === 'fr'
                  ? 'Ex: Tu es un assistant de vente pour une boutique de vêtements. Tu dois être enthousiaste, proposer des promotions, et toujours demander la taille du client...'
                  : 'Ex: You are a sales assistant for a clothing store. You should be enthusiastic, offer promotions, and always ask for the customer\'s size...'
              }
            />
          </div>
          <button
            onClick={() => {
              saveAIInstructions(aiInstructions);
              saveAITone(aiTone);
              handleSave(language === 'fr' ? 'Instructions IA' : 'AI Instructions');
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {t('save')}
          </button>
        </div>
      </div>

      {/* Assistant Sandbox Testing */}
      <div className="card p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
            <Smartphone className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {language === 'fr' ? '🧪 Tester mon Assistant (Mode Simulation)' : '🧪 Test my Assistant (Simulation Mode)'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {language === 'fr'
                ? 'Prévisualisez l\'expérience de vos clients avant de publier sur WhatsApp'
                : 'Preview your customers\' experience before publishing to WhatsApp'}
            </p>
          </div>
        </div>

        {/* Simulation Alert */}
        <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">
              {language === 'fr'
                ? '🔄 Mode Simulation : Ajustez vos instructions à gauche et testez le rendu en direct ici avant de publier sur votre vrai WhatsApp.'
                : '🔄 Simulation Mode: Adjust your instructions and test live rendering here before publishing to your real WhatsApp.'}
            </span>
          </div>
        </div>

        {/* Phone Simulator */}
        <div className="flex justify-center">
          <div className="w-[320px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
            {/* Phone Notch */}
            <div className="w-32 h-7 mx-auto bg-gray-900 rounded-b-2xl relative -top-1">
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gray-700 rounded-full" />
            </div>

            {/* WhatsApp-style Header */}
            <div className="bg-[#075e54] text-white px-4 py-3 rounded-t-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{user?.shopName || 'Ma Boutique'}</p>
                <p className="text-xs text-white/70">
                  {language === 'fr' ? 'Assistant virtuel' : 'Virtual assistant'}
                </p>
              </div>
            </div>

            {/* Chat Area */}
            <div className="bg-[#ece5dd] dark:bg-[#0b141a] h-[350px] overflow-y-auto p-3 space-y-3">
              {sandboxMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-lg text-sm ${
                      msg.role === 'user'
                        ? 'bg-[#dcf8c6] dark:bg-[#005c4b] text-gray-900 dark:text-white'
                        : 'bg-white dark:bg-[#202c33] text-gray-900 dark:text-white'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-1 mb-1 text-[#075e54] text-xs font-medium">
                        <Bot className="w-3 h-3" />
                        {language === 'fr' ? 'IA' : 'AI'}
                      </div>
                    )}
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {sandboxLoading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-[#202c33] px-4 py-2 rounded-lg">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-[#f0f0f0] dark:bg-[#202c33] px-2 py-2 rounded-b-xl flex items-center gap-2">
              <input
                type="text"
                value={sandboxInput}
                onChange={(e) => setSandboxInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSandboxSend()}
                placeholder={language === 'fr' ? 'Écrivez un message test...' : 'Type a test message...'}
                className="flex-1 bg-white dark:bg-[#2a3942] text-gray-900 dark:text-white text-sm px-4 py-2.5 rounded-full border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-whatsapp-green"
                disabled={sandboxLoading}
              />
              <button
                onClick={handleSandboxSend}
                disabled={!sandboxInput.trim() || sandboxLoading}
                className="w-10 h-10 rounded-full bg-[#075e54] text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#054d47] transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            {/* Home Indicator */}
            <div className="pt-2 pb-1 flex justify-center">
              <div className="w-32 h-1 bg-gray-700 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* CARD B: Knowledge Base (Locked for Starter/Plume) */}
      <div className={`card p-6 ${isKnowledgeBaseLocked ? 'opacity-75' : ''}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {language === 'fr' ? 'Base de connaissances personnalisée' : 'Custom Knowledge Base'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {language === 'fr'
                  ? 'Ajoutez vos prix, produits et informations que l\'IA utilisera comme source de vérité'
                  : 'Add your prices, products, and information the AI will use as its source of truth'}
              </p>
            </div>
          </div>
          {isKnowledgeBaseLocked && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-lg text-sm">
              <Lock className="w-4 h-4" />
              {language === 'fr' ? 'Pro requis' : 'Pro required'}
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="relative">
            <textarea
              value={knowledgeBase}
              onChange={(e) => setKnowledgeBase(e.target.value)}
              disabled={isKnowledgeBaseLocked}
              rows={8}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder={
                language === 'fr'
                  ? `Exemples de données à ajouter:
- Prix livraison : 2000 FCFA dans Dakar, 5000 FCFA hors Dakar
- Horaires : Lundi-Samedi 9h-19h
- Nike Air Max 42 : 45000 FCFA
- Adidas Ultraboost : 50000 FCFA
- Délai de livraison : 2-3 jours ouvrables`
                  : `Example data to add:
- Delivery price: 2000 FCFA within Dakar, 5000 FCFA outside
- Hours: Monday-Saturday 9am-7pm
- Nike Air Max 42: 45000 FCFA
- Adidas Ultraboost: 50000 FCFA
- Delivery time: 2-3 business days`
              }
            />
            <button
              disabled={isKnowledgeBaseLocked}
              className="absolute bottom-3 right-3 p-2 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border hover:bg-gray-100 dark:hover:bg-whatsapp-dark-border transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Mic className="w-4 h-4 text-gray-500" />
            </button>
          </div>
          {!isKnowledgeBaseLocked && (
            <button
              onClick={() => {
                saveKnowledgeBase(knowledgeBase);
                handleSave(language === 'fr' ? 'Base de connaissances' : 'Knowledge Base');
              }}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {t('save')}
            </button>
          )}
          {isKnowledgeBaseLocked && (
            <div className="p-4 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                    {language === 'fr' ? 'Débloquez la base de connaissances' : 'Unlock Knowledge Base'}
                  </p>
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    {language === 'fr' ? 'Passez à Pro pour ajouter vos données personnalisées' : 'Upgrade to Pro to add your custom data'}
                  </p>
                </div>
                <button
                  onClick={handleUpgradePlaceholder}
                  className="btn-primary text-sm py-2"
                >
                  {t('upgrade')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Catalogue */}
      <div className={`card p-6 ${isCatalogueLocked ? 'opacity-75' : ''}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {t('catalogueTitle')}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t('catalogueSubtitle')}
            </p>
          </div>
          {isCatalogueLocked && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-lg text-sm">
              <Lock className="w-4 h-4" />
              {language === 'fr' ? 'Premium requis' : 'Premium required'}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="border border-gray-200 dark:border-whatsapp-dark-border rounded-xl p-3 space-y-3"
            >
              <div className="w-full aspect-square rounded-lg bg-gray-100 dark:bg-whatsapp-dark flex items-center justify-center overflow-hidden relative">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <ImageIcon className="w-8 h-8" />
                    <span className="text-xs">{language === 'fr' ? 'Ajouter image' : 'Add image'}</span>
                  </div>
                )}
                {!isCatalogueLocked && (
                  <button
                    type="button"
                    onClick={() => fileInputRefs.current[product.id]?.click()}
                    className="absolute bottom-2 right-2 p-1.5 rounded-full bg-white/90 dark:bg-whatsapp-dark-light/90 text-gray-700 dark:text-gray-200 shadow-sm"
                  >
                    {uploadingProductId === product.id ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                  </button>
                )}
                <input
                  ref={(input) => {
                    fileInputRefs.current[product.id] = input;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(product.id, e)}
                />
              </div>
              <input
                type="text"
                value={product.title}
                onChange={(e) => handleProductUpdate(product.id, 'title', e.target.value)}
                disabled={isCatalogueLocked}
                placeholder={language === 'fr' ? 'Nom du produit' : 'Product name'}
                className="w-full px-2 py-1.5 text-sm rounded border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={product.price}
                  onChange={(e) => handleProductUpdate(product.id, 'price', e.target.value)}
                  disabled={isCatalogueLocked}
                  placeholder="0 FCFA"
                  className="flex-1 px-2 py-1.5 text-sm rounded border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span className="text-xs text-gray-500">FCFA</span>
              </div>
            </div>
          ))}
        </div>

        {isCatalogueLocked && (
          <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                  {language === 'fr' ? 'Débloquez le catalogue produits' : 'Unlock product catalogue'}
                </p>
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  {language === 'fr' ? 'Passez à Premium pour ajouter vos produits' : 'Upgrade to Premium to add your products'}
                </p>
              </div>
              <button
                onClick={handleUpgradePlaceholder}
                className="btn-primary text-sm py-2"
              >
                {t('upgrade')}
              </button>
            </div>
          </div>
        )}

        {!isCatalogueLocked && (
          <button
            onClick={() => {
              const validProducts = products.filter(p => p.title || p.price).map(p => ({ title: p.title, price: p.price }));
              saveProducts(validProducts);
              handleSave(language === 'fr' ? 'Catalogue' : 'Catalogue');
            }}
            className="btn-primary flex items-center gap-2 mt-4"
          >
            <Save className="w-4 h-4" />
            {t('save')}
          </button>
        )}
      </div>

      {/* Auto Reminder */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {t('autoReminder')}
          </h2>
          <button
            onClick={() => {
              const newValue = !autoReminder;
              setAutoReminder(newValue);
              saveAutoReminder(newValue);
              showToast(language === 'fr' ? 'Paramètre mis à jour' : 'Setting updated', 'success');
            }}
            className={`toggle-switch ${autoReminder ? 'toggle-switch-active' : 'toggle-switch-bg'}`}
          >
            <span className={`toggle-switch-thumb ${autoReminder ? 'toggle-switch-thumb-active' : 'toggle-switch-thumb-inactive'}`} />
          </button>
        </div>
        {autoReminder && (
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {t('reminderTemplate')}
            </label>
            <textarea
              value={reminderTemplate}
              onChange={(e) => setReminderTemplate(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm resize-none"
            />
            <button
              onClick={() => {
                saveReminderTemplate(reminderTemplate);
                handleSave(language === 'fr' ? 'Relance automatique' : 'Auto reminder');
              }}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {t('save')}
            </button>
          </div>
        )}
      </div>

      {/* Voice Notes Simulator */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {t('voiceSimulatorTitle')}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <button
                onClick={async () => {
                  setIsPlayingVoice(!isPlayingVoice);
                  // Generate AI response based on transcript
                  if (!isPlayingVoice && !aiGeneratedReply) {
                    try {
                      const response = await generateSandboxResponse(voiceTranscript, language, user?.shopName || 'Ma Boutique');
                      setAiGeneratedReply(response.content);
                    } catch (error) {
                      console.error('Voice AI error:', error);
                    }
                  }
                }}
                className="w-12 h-12 rounded-full bg-whatsapp-green text-white flex items-center justify-center hover:bg-whatsapp-green-dark transition-colors"
              >
                {isPlayingVoice ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
              </button>
              <div className="flex-1">
                <div className="h-10 bg-gray-100 dark:bg-whatsapp-dark rounded-lg flex items-center px-4">
                  <div className="flex items-end gap-1 h-6">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-whatsapp-green rounded-full animate-pulse"
                        style={{ height: `${20 + Math.sin(i * 0.5) * 20}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">0:15</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                {t('transcription')}
              </label>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-whatsapp-dark border border-gray-100 dark:border-whatsapp-dark-border">
                <p className="text-sm text-gray-700 dark:text-gray-300">{voiceTranscript}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-whatsapp-green mb-2">
                {t('aiReply')}
              </label>
              <div className="p-3 rounded-lg bg-whatsapp-green/10 border border-whatsapp-green/20 min-h-[60px]">
                {aiGeneratedReply ? (
                  <p className="text-sm text-gray-700 dark:text-gray-300">{aiGeneratedReply}</p>
                ) : (
                  <p className="text-sm text-gray-400 dark:text-gray-500 italic">
                    {language === 'fr' ? 'Cliquez sur Play pour générer la réponse IA...' : 'Click Play to generate AI response...'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BYOK */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {t('byokTitle')}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {t('byokSubtitle')}
        </p>
        <div className="flex items-center gap-3">
          <input
            type="password"
            value={byokApiKey}
            onChange={(e) => setByokApiKey(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm"
            placeholder={t('apiKeyPlaceholder')}
          />
          <button
            onClick={() => {
              localStorage.setItem('waza_byok_api_key', byokApiKey);
              handleSave(language === 'fr' ? 'Clé API' : 'API key');
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {t('save')}
          </button>
        </div>
      </div>

      {upgradeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-whatsapp-dark-light p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {language === 'fr' ? 'Mise à niveau' : 'Upgrade'}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {language === 'fr'
                ? 'Cette option de mise à niveau est temporairement en cours de préparation.'
                : 'This upgrade option is temporarily being prepared.'}
            </p>
            <button
              onClick={() => setUpgradeModalOpen(false)}
              className="mt-4 w-full btn-primary"
            >
              {language === 'fr' ? 'Fermer' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
