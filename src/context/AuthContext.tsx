import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { SESSION_HOURS } from '../config/constants';
import { supabase } from '../lib/supabase';
import type { Profile } from '../types/database';

interface AuthContextValue {
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  signup: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const loginAtKey = 'loginAt';
const usernamePattern = /^[a-z0-9_]{3,20}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AuthContext = createContext<AuthContextValue | null>(null);

function validateUsername(username: string) {
  if (!usernamePattern.test(username)) return 'El usuario debe tener entre 3 y 20 caracteres: letras minúsculas, números o guion bajo.';
  return null;
}

function validateLogin(identifier: string, password: string) {
  if (!usernamePattern.test(identifier) && !emailPattern.test(identifier)) return 'Escribe un usuario válido o el correo con el que creaste tu cuenta.';
  if (password.length < 6) return 'La clave debe tener al menos 6 caracteres.';
  return null;
}

function toEmail(identifier: string) {
  const normalized = identifier.trim().toLowerCase();
  return normalized.includes('@') ? normalized : `${normalized}@emylover.app`;
}

function errorMessage(message: string) {
  if (message.includes('Invalid login credentials')) return 'El usuario o la clave no son correctos.';
  if (message.includes('User already registered')) return 'Ese usuario ya está registrado.';
  if (message.includes('Password should be at least')) return 'La clave debe tener al menos 6 caracteres.';
  if (message.includes('Email not confirmed')) return 'Esta cuenta todavía no está confirmada. Desactiva Confirm email en Supabase o confirma la cuenta.';
  if (message.includes('Invalid API key') || message.includes('JWT')) return 'La configuración de Supabase no es válida. Revisa la URL y la anon key del archivo .env.';
  return 'No pudimos completar esta acción. Inténtalo de nuevo.';
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(userId: string) {
    const { data, error } = await supabase.from('profiles').select().eq('id', userId).maybeSingle();
    if (error) return null;
    return data;
  }

  async function endSession() {
    window.localStorage.removeItem(loginAtKey);
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }

  async function sessionIsValid() {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return true;

    const loginAt = window.localStorage.getItem(loginAtKey);
    const timestamp = loginAt ? Number(loginAt) : Number.NaN;
    const expired = !Number.isFinite(timestamp) || Date.now() - timestamp > SESSION_HOURS * 60 * 60 * 1000;

    if (!expired) return true;
    await endSession();
    return false;
  }

  async function setSessionUser(sessionUser: User | null) {
    if (!sessionUser) {
      setUser(null);
      setProfile(null);
      return;
    }

    setUser(sessionUser);
    setProfile(await loadProfile(sessionUser.id));
  }

  useEffect(() => {
    let active = true;

    async function initialize() {
      const { data } = await supabase.auth.getSession();
      const valid = !data.session || await sessionIsValid();
      if (active && valid) await setSessionUser(data.session?.user ?? null);
      if (active) setLoading(false);
    }

    void initialize();
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) void setSessionUser(session?.user ?? null);
    });

    const verifySession = () => {
      if (document.visibilityState === 'visible') void sessionIsValid();
    };
    document.addEventListener('visibilitychange', verifySession);
    const interval = window.setInterval(() => void sessionIsValid(), 60 * 1000);

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
      document.removeEventListener('visibilitychange', verifySession);
      window.clearInterval(interval);
    };
  }, []);

  async function login(identifier: string, password: string) {
    const validationError = validateLogin(identifier, password);
    if (validationError) throw new Error(validationError);

    const { data, error } = await supabase.auth.signInWithPassword({ email: toEmail(identifier), password });
    if (error || !data.user) throw new Error(errorMessage(error?.message ?? ''));

    window.localStorage.setItem(loginAtKey, String(Date.now()));
    await setSessionUser(data.user);
  }

  async function signup(username: string, password: string) {
    const validationError = validateUsername(username);
    if (validationError) throw new Error(validationError);
    if (password.length < 6) throw new Error('La clave debe tener al menos 6 caracteres.');

    const { data, error } = await supabase.auth.signUp({ email: toEmail(username), password });
    if (error || !data.user || !data.session) throw new Error(errorMessage(error?.message ?? ''));

    window.localStorage.setItem(loginAtKey, String(Date.now()));
    await setSessionUser(data.user);
  }

  const value: AuthContextValue = {
    user,
    profile,
    isAdmin: profile?.role === 'admin',
    loading,
    login,
    signup,
    logout: endSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider.');
  return context;
}
