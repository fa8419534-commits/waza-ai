import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { supabase } from '../lib/supabase.ts';
import type { User } from '../types.ts';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string, shopName: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  updatePlan: (planId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchUserProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (data && !error) {
      setUser({
        id: userId,
        email: data.email,
        fullName: data.full_name,
        shopName: data.shop_name,
        subscriptionPlan: data.subscription_plan,
        conversationCount: data.conversation_count,
        conversationLimit: data.conversation_limit,
        createdAt: data.created_at,
      });
    }
    setLoading(false);
  }

  async function signUp(email: string, password: string, fullName: string, shopName: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) return { error };

    if (data.user) {
      // Create profile
      const { error: profileError } = await supabase.from('profiles').insert({
        id: data.user.id,
        email,
        full_name: fullName,
        shop_name: shopName,
        subscription_plan: 'starter',
        conversation_count: 0,
        conversation_limit: 150,
      });

      if (profileError) {
        return { error: new Error(profileError.message) };
      }

      // Create knowledge base entry
      await supabase.from('knowledge_base').insert({
        profile_id: data.user.id,
        content: '',
      });

      // Create channel connections entry
      await supabase.from('channel_connections').insert({
        profile_id: data.user.id,
      });
    }

    return { error: null };
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { error };
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
  }

  async function updatePlan(planId: string) {
    if (!user) return;

    // Plan conversation limits
    const planLimits: Record<string, number> = {
      decouverte: 20,
      plume: 0, // Unlimited generator, no conversations
      starter: 1000,
      pro: 1000,
      premium: 1000,
      artillerie: 1000,
    };

    const newLimit = planLimits[planId] ?? 1000;

    // Update in Supabase
    const { error } = await supabase
      .from('profiles')
      .update({
        subscription_plan: planId,
        conversation_limit: newLimit,
      })
      .eq('id', user.id);

    if (!error) {
      setUser({
        ...user,
        subscriptionPlan: planId as User['subscriptionPlan'],
        conversationLimit: newLimit,
      });

      // Store payment info in localStorage for admin tracking
      localStorage.setItem('waza_user_plan', planId);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, updatePlan }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
