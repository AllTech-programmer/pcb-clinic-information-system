import { createBrowserClient } from "@supabase/ssr"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://vsrphwcoucqdclncivfd.supabase.co"
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZzcnBod2NvdWNxZGNsbmNpdmZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzMDYyOTAsImV4cCI6MjA4MDg4MjI5MH0.RQnsiE16wycrjsm6Ak0WwjfhycY7G6st7gxtD-MbqT8"

export const createClient = () => {
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}

export const supabase = createClient()
