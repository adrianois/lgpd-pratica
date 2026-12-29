import { supabase } from '../../../lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Método ${req.method} não permitido` });
  }

  const authHeader = req.headers.authorization;
  const museToken = process.env.MUSE_API_TOKEN;

  if (!museToken || authHeader !== `Bearer ${museToken}`) {
    return res.status(401).json({ error: 'Não autorizado' });
  }

  const { titulo, slug, conteudo, resumo, autor } = req.body;

  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ error: 'Campo titulo é obrigatório e deve ser um texto válido' });
  }

  if (!slug || typeof slug !== 'string' || !/^[a-z0-9-]+$/.test(slug)) {
    return res.status(400).json({ error: 'Campo slug é obrigatório e deve conter apenas letras minúsculas, números e hífens' });
  }

  if (!conteudo || typeof conteudo !== 'string' || conteudo.trim() === '') {
    return res.status(400).json({ error: 'Campo conteudo é obrigatório e deve ser um texto válido' });
  }

  if (resumo && typeof resumo !== 'string') {
    return res.status(400).json({ error: 'Campo resumo deve ser um texto' });
  }

  if (autor && typeof autor !== 'string') {
    return res.status(400).json({ error: 'Campo autor deve ser um texto' });
  }

  const { data, error } = await supabase
    .from('artigos')
    .insert([{ titulo, slug, conteudo, resumo, autor }]);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(201).json({ message: 'Artigo criado com sucesso', data });
}
