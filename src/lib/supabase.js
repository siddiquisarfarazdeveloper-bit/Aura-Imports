/**
 * AURA IMPORTS — Supabase Integration Placeholder
 * Ready for future backend connection (products catalog, orders, customer profiles).
 */

export const supabaseConfig = {
  url: import.meta.env?.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env?.VITE_SUPABASE_ANON_KEY || '',
};

export const isSupabaseConfigured = Boolean(
  supabaseConfig.url && supabaseConfig.anonKey
);

/**
 * Placeholder client interface matching @supabase/supabase-js patterns
 * so future integration only requires installing @supabase/supabase-js
 * and calling createClient(supabaseConfig.url, supabaseConfig.anonKey).
 */
export const supabase = {
  isConfigured: isSupabaseConfigured,
  from(tableName) {
    return {
      async select() {
        return {
          data: null,
          error: isSupabaseConfigured
            ? null
            : new Error(`Supabase not yet configured for table "${tableName}". Using local catalog.`),
        };
      },
      async insert(payload) {
        return {
          data: payload,
          error: null,
        };
      },
    };
  },
};

export default supabase;
