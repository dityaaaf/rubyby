import { isSupabaseConfigured, supabase } from './supabase';

export interface ProposalResponse {
  id: string;
  answer: 'yes' | 'no';
  message: string | null;
  created_at: string;
}

export async function saveResponse(answer: 'yes' | 'no', message: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.from('proposal_responses').insert({ answer, message });
  if (error) throw error;
}

export async function getLatestResponse(): Promise<ProposalResponse | null> {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase
    .from('proposal_responses')
    .select('id, answer, message, created_at')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) return null;
  return (data as ProposalResponse | null) ?? null;
}
