import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Returns null when env vars are not set, so the site still works without a database.
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
