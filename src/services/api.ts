import { supabase } from '../lib/supabase';
import type { ContactFormData, ContactMessage } from '../types';

export const submitContactMessage = async (data: ContactFormData): Promise<{ success: boolean; error?: string }> => {
  try {
    const { error } = await supabase
      .from('contact_messages')
      .insert([data]);

    if (error) {
      console.error('Error submitting contact message:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Unexpected error:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
};

export const getAllMessages = async (): Promise<{ messages: ContactMessage[]; error?: string }> => {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching messages:', error);
      return { messages: [], error: error.message };
    }

    return { messages: data || [] };
  } catch (error) {
    console.error('Unexpected error:', error);
    return { messages: [], error: 'An unexpected error occurred' };
  }
};
