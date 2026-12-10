import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export async function submitLead(firstName: string, email: string, phone: string | null) {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Lead capture is not configured in this environment.');
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { error } = await supabase.from('ebook_leads').insert({
    first_name: firstName,
    email,
    phone: phone && phone.trim() ? phone.trim() : null,
    source: 'co2-landing-ebook',
  });
  if (error) throw error;
}
