import { supabase } from '../lib/supabaseClient';

describe('Supabase Connection and Models', () => {
  test('supabase client is initialized', () => {
    expect(supabase).toBeDefined();
    expect(typeof supabase.from).toBe('function');
  });

  test('artigos model query structure', () => {
    const query = supabase.from('artigos').select('*');
    expect(query).toBeDefined();
  });

  test('mensagens_contato model query structure', () => {
    const query = supabase.from('mensagens_contato').select('*');
    expect(query).toBeDefined();
  });

  test('paginas_institucionais model query structure', () => {
    const query = supabase.from('paginas_institucionais').select('*');
    expect(query).toBeDefined();
  });
});