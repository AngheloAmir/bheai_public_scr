import { createClient } from "@supabase/supabase-js";

let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL      || process.env.NEXT_PUBLIC_SUPABASE_URL;
let supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if( !supabaseUrl)
    supabaseUrl = '';

if( !supabaseKey)
    supabaseKey = '';

const supabaseMain    = createClient(supabaseUrl, supabaseKey);
export const supabase = supabaseMain;

//const { data, error } = await supabase.auth.signInAnonymously()
