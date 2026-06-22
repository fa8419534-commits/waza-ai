import { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, RefreshCw, FileText, MessageSquare, Share2, Star, Lock, Zap, Crown } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.tsx';
import { useLanguage } from '../hooks/useLanguage.tsx';
import { useToast } from './Toast.tsx';
import { copyToClipboard } from '../utils.ts';
import { generateWithGroq } from '../lib/groqEngine.ts';

const MAX_FREE_GENERATIONS = 3;
const WAZA_PLUME_PRICE = 3000;

export function GeneratorTab() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [contentType, setContentType] = useState<'sales' | 'product' | 'status'>('sales');
  const [input, setInput] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generationsUsed, setGenerationsUsed] = useState(() => {
    const stored = localStorage.getItem('waza_generations_used');
    return stored ? parseInt(stored) : 0;
  });

  const isWazaPlume = user?.subscriptionPlan === 'plume';
  const isUnlimited = isWazaPlume || (user?.subscriptionPlan && !['starter', undefined].includes(user.subscriptionPlan));
  const isBlocked = !isUnlimited && generationsUsed >= MAX_FREE_GENERATIONS;

  useEffect(() => {
    localStorage.setItem('waza_generations_used', generationsUsed.toString());
  }, [generationsUsed]);

  const handleGenerate = async () => {
    if (!input.trim() || isBlocked) return;

    setIsGenerating(true);
    setGeneratedContent('');

    try {
      const prompt = contentType === 'sales'
        ? `${language === 'fr' ? 'Génère un message de vente persuasif pour WhatsApp pour:' : 'Generate a persuasive sales message for WhatsApp for:'} ${input}`
        : contentType === 'product'
        ? `${language === 'fr' ? 'Génère une description de produit attrayante pour WhatsApp:' : 'Generate an attractive product description for WhatsApp:'} ${input}`
        : `${language === 'fr' ? 'Génère un statut WhatsApp accrocheur pour:' : 'Generate a catchy WhatsApp status for:'} ${input}`;

      const response = await generateWithGroq(prompt, 'generator', language);
      setGeneratedContent(response.content);

      if (!isUnlimited) {
        setGenerationsUsed(prev => prev + 1);
        showToast(language === 'fr' ? 'Contenu généré avec succès!' : 'Content generated successfully!', 'success');
      } else {
        showToast(language === 'fr' ? 'Contenu généré avec succès!' : 'Content generated successfully!', 'success');
      }
    } catch (error) {
      showToast(language === 'fr' ? 'Erreur lors de la génération' : 'Error during generation', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    await copyToClipboard(generatedContent);
    setCopied(true);
    showToast(language === 'fr' ? 'Copié dans le presse-papier!' : 'Copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const inspiringExamples = [
    {
      type: 'sales',
      title: language === 'fr' ? 'Discours de vente efficace' : 'Effective sales pitch',
      content: language === 'fr'
        ? 'J\'ai augmenté mes ventes de 200% avec ce message simple!'
        : 'I increased my sales by 200% with this simple message!',
    },
    {
      type: 'product',
      title: language === 'fr' ? 'Description produit attrayante' : 'Attractive product description',
      content: language === 'fr'
        ? 'Mes clients adorent la clarté de mes descriptions.'
        : 'My customers love the clarity of my descriptions.',
    },
    {
      type: 'status',
      title: language === 'fr' ? 'Statut WhatsApp viral' : 'Viral WhatsApp status',
      content: language === 'fr'
        ? 'Partagé 50 fois en une journée!'
        : 'Shared 50 times in one day!',
    },
  ];

  const fakeReviews = [
    {
      name: 'Fatou M.',
      text: language === 'fr'
        ? 'Grâce au générateur, mes ventes ont explosé!'
        : 'Thanks to the generator, my sales exploded!',
      rating: 5,
    },
    {
      name: 'Moussa D.',
      text: language === 'fr'
        ? 'Je gagne un temps précieux chaque jour.'
        : 'I save precious time every day.',
      rating: 5,
    },
    {
      name: 'Aicha B.',
      text: language === 'fr'
        ? 'Les messages générés sont très professionnels.'
        : 'The generated messages are very professional.',
      rating: 5,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Free Trial Counter / Unlimited Badge */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('generatorTitle')}
        </h2>
        {isUnlimited ? (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-whatsapp-green/10 text-whatsapp-green rounded-full text-sm font-medium">
            <Crown className="w-4 h-4" />
            {language === 'fr' ? 'Illimité' : 'Unlimited'}
          </div>
        ) : (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
            isBlocked ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
          }`}>
            <Zap className="w-4 h-4" />
            {language === 'fr' ? 'Générations gratuites' : 'Free generations'}: {generationsUsed} / {MAX_FREE_GENERATIONS}
          </div>
        )}
      </div>

      {/* Subscription Banner when blocked */}
      {isBlocked && (
        <div className="card p-6 bg-gradient-to-r from-whatsapp-green/10 to-emerald-500/10 border-whatsapp-green/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-whatsapp-green/20 flex items-center justify-center">
                <Lock className="w-7 h-7 text-whatsapp-green" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {language === 'fr' ? 'Débloquez le Générateur en illimité!' : 'Unlock Unlimited Generator!'}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {language === 'fr'
                    ? `Avec le forfait Waza Plume pour seulement ${WAZA_PLUME_PRICE.toLocaleString()} FCFA/mois ! 🚀`
                    : `With Waza Plume plan for only ${WAZA_PLUME_PRICE.toLocaleString()} FCFA/month! 🚀`}
                </p>
              </div>
            </div>
            <button className="btn-primary flex items-center gap-2 whitespace-nowrap">
              <Crown className="w-4 h-4" />
              {language === 'fr' ? 'Débloquer maintenant' : 'Unlock now'}
            </button>
          </div>
        </div>
      )}

      {/* Generator */}
      <div className={`card p-6 ${isBlocked ? 'opacity-50 pointer-events-none' : ''}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            {/* Content Type Selector */}
            <div className="flex flex-wrap gap-2">
              {[
                { type: 'sales', icon: MessageSquare, label: t('salesPitch') },
                { type: 'product', icon: FileText, label: t('productDescription') },
                { type: 'status', icon: Share2, label: t('statusUpdate') },
              ].map(({ type, icon: Icon, label }) => (
                <button
                  key={type}
                  onClick={() => setContentType(type as 'sales' | 'product' | 'status')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    contentType === type
                      ? 'bg-whatsapp-green text-white'
                      : 'bg-gray-100 dark:bg-whatsapp-dark-border text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {language === 'fr'
                  ? 'Décrivez votre produit/offre (ex: CHAUSSURE 2000F)'
                  : 'Describe your product/offer (ex: SHOES 2000F)'}
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isBlocked}
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark text-gray-900 dark:text-white input-focus text-sm resize-none disabled:opacity-50"
                placeholder={
                  language === 'fr'
                    ? 'Ex: CHAUSSURE NIKE 25000F, TÉLÉPHONE SAMSUNG 150000F...'
                    : 'Ex: NIKE SHOES 25000F, SAMSUNG PHONE 150000F...'
                }
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || isBlocked}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  {t('generating')}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {t('generate')}
                </>
              )}
            </button>
          </div>

          {/* Output Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {language === 'fr' ? 'Contenu généré (WhatsApp-ready)' : 'Generated Content (WhatsApp-ready)'}
              </label>
              {generatedContent && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 text-sm text-whatsapp-green hover:underline"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      {t('copied')}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {t('copyToClipboard')}
                    </>
                  )}
                </button>
              )}
            </div>
            <div className="min-h-[300px] rounded-lg border border-gray-200 dark:border-whatsapp-dark-border bg-gray-50 dark:bg-whatsapp-dark p-4 overflow-auto">
              {generatedContent ? (
                <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                  {generatedContent}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                  <div className="text-center">
                    <Sparkles className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>
                      {language === 'fr'
                        ? 'Entrez un produit et cliquez sur Générer'
                        : 'Enter a product and click Generate'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Inspiring Examples */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {t('inspirationTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {inspiringExamples.map((example, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-gray-100 dark:border-whatsapp-dark-border bg-gradient-to-br from-whatsapp-green/5 to-transparent"
            >
              <div className="flex items-center gap-2 mb-2">
                {example.type === 'sales' && <MessageSquare className="w-4 h-4 text-whatsapp-green" />}
                {example.type === 'product' && <FileText className="w-4 h-4 text-whatsapp-green" />}
                {example.type === 'status' && <Share2 className="w-4 h-4 text-whatsapp-green" />}
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {example.title}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{example.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Fake Reviews */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {language === 'fr' ? 'Avis des utilisateurs' : 'User Reviews'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fakeReviews.map((review, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-gray-100 dark:border-whatsapp-dark-border"
            >
              <div className="flex items-center gap-1 mb-2">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                "{review.text}"
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-whatsapp-green/10 flex items-center justify-center">
                  <span className="text-xs font-medium text-whatsapp-green">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {review.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
