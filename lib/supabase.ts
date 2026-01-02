import { createClient as createSupabaseClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://hjzfkrxmrbzujjsayvmi.supabase.co"
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqemZrcnhtcmJ6dWpqc2F5dm1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE0NDY4MzUsImV4cCI6MjA2NzAyMjgzNX0.nCYm-YI4xPghh-rKSzwBiXPCJPdx7iodq1RkPOxPQvQ"

export function createClient() {
  return createSupabaseClient(supabaseUrl, supabaseAnonKey)
}
