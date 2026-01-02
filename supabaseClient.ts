import { createClient } from '@supabase/supabase-js';

// Fixed: Removed missing vite/client reference and used type casting for import.meta to access environment variables safely
const env = (import.meta as any).env || {};
const supabaseUrl = env.VITE_SUPABASE_URL || 'https://sua-url-do-supabase.supabase.co';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || 'sua-chave-anonima';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * TECH LEAD NOTE:
 * Certifique-se de que o Row Level Security (RLS) esteja ativo no Supabase.
 * Para operações sensíveis (cofre), considere usar criptografia no nível do banco
 * ou através de uma Edge Function para maior segurança antes de salvar a string.
 */