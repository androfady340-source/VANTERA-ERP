import { createClient } from '@supabase/supabase-js';

// These are Supabase's public browser credentials (publishable key only).
// Environment variables can override them for local or hosted deployments.
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || 'https://lejyziqyiinaofblcums.supabase.co';
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'sb_publishable_R3pmiwWp7uBlqMwsLoUkaQ_d01qIEaO';

export const ready = Boolean(url && key);
export const db = ready ? createClient(url, key, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
}) : null;
