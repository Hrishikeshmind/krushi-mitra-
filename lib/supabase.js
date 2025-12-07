import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';

const supabaseUrl = 'https://uortsueihcnksekvlyxe.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVvcnRzdWVpaGNua3Nla3ZseXhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwMzY2MTgsImV4cCI6MjA4MDYxMjYxOH0.epfsreXG5Y4l5yx-22OvOjpP4Lcq75MXxsMf6SzmxkI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        storage: null, // We'll manage session handling manually or use expo-secure-store if needed later. For now, default memory/auto is fine for dev.
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});

// Helper to tell Supabase about App State changes (optional but good for auth refresh)
AppState.addEventListener('change', (state) => {
    if (state === 'active') {
        supabase.auth.startAutoRefresh();
    } else {
        supabase.auth.stopAutoRefresh();
    }
});
