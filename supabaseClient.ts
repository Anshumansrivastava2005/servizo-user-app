
import { createClient } from '@supabase/supabase-js';

// Configuration from user
const supabaseUrl = 'https://oghusinfdzfgmozfofum.supabase.co';
const supabaseKey = 'sb_publishable_zFyabJIzF6zEO_Y-zFmm4g_aQZrzQGk';

/**
 * Initialize Supabase client with explicit auth options.
 * This prevents common "Cannot read properties of undefined (reading 'storage')" 
 * errors that occur in some ESM/CDN environments where the default storage
 * detection might fail or be restricted.
 */
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    // Explicitly handle storage to ensure stability
    storage: window.localStorage
  }
});
