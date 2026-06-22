export interface User {
  id: string;
  email: string;
  fullName: string;
  shopName: string;
  subscriptionPlan: 'decouverte' | 'plume' | 'starter' | 'pro' | 'premium' | 'artillerie';
  conversationCount: number;
  conversationLimit: number;
  createdAt: string;
}

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  channel: 'whatsapp' | 'instagram' | 'messenger' | 'website';
  aiActive: boolean;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: 'customer' | 'merchant' | 'ai';
  content: string;
  timestamp: string;
  type?: 'text' | 'image' | 'voice';
  transcription?: string;
}

export interface Product {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  description: string;
}

export interface ChannelConnection {
  whatsappConnected: boolean;
  whatsappPhoneId: string;
  whatsappWabaId: string;
  whatsappToken: string;
  instagramConnected: boolean;
  messengerConnected: boolean;
  websiteWidgetActive: boolean;
  webhookVerified: boolean;
}

export interface KnowledgeBase {
  content: string;
  autoReminderEnabled: boolean;
  reminderTemplate: string;
  byokApiKey: string;
}

export type TabId = 'conversations' | 'ai-channels' | 'generator' | 'pricing' | 'admin';

export interface SubscriptionPlan {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  conversationLimit: number;
  features: string[];
  featuresEn: string[];
  locked: boolean;
}

export interface Translations {
  [key: string]: {
    fr: string;
    en: string;
  };
}
