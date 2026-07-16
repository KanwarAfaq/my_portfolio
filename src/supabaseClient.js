import { createClient } from '@supabase/supabase-js'

// Vite uses import.meta.env to read variables from your .env file
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Create and export the client so we can use it in any component
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
export default supabase;