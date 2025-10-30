import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://your-supabase-project-url.supabase.co"; // From your Supabase dashboard
const supabaseAnonKey = "your-anon-key"; // From Supabase > Settings > API

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
