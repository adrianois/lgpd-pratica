import handler from '../pages/api/muse/artigos';
import { supabase } from '../lib/supabaseClient';

jest.mock('../lib/supabaseClient', () => ({
  supabase: {
    from: jest.fn(() => ({
      insert: jest.fn().mockResolvedValue({ data: [{ id: 1 }], error: null })
    }))
  }
}));

describe('API /api/muse/artigos', () => {
  const originalToken = process.env.MUSE_API_TOKEN;

  beforeEach(() => {
    process.env.MUSE_API_TOKEN = 'test-token';
    jest.clearAllMocks();
  });

  afterEach(() => {
    process.env.MUSE_API_TOKEN = originalToken;
  });

  test('retorna 405 se o método não for POST', async () => {
    const req = { method: 'GET', headers: {} };
    const res = {
      setHeader: jest.fn(),
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(405);
    expect(res.json).toHaveBeenCalledWith({ error: 'Método GET não permitido' });
  });

  test('retorna 401 se o token não for fornecido ou for inválido', async () => {
    const req = { method: 'POST', headers: { authorization: 'Bearer wrong-token' } };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Não autorizado' });
  });

  test('retorna 400 se faltar o título ou for inválido', async () => {
    const req = {
      method: 'POST',
      headers: { authorization: 'Bearer test-token' },
      body: { slug: 'artigo-teste', conteudo: 'Conteúdo do artigo' }
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Campo titulo é obrigatório e deve ser um texto válido' });
  });

  test('retorna 400 se o slug for inválido', async () => {
    const req = {
      method: 'POST',
      headers: { authorization: 'Bearer test-token' },
      body: { titulo: 'Título', slug: 'Slug Inválido!', conteudo: 'Conteúdo' }
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Campo slug é obrigatório e deve conter apenas letras minúsculas, números e hífens' });
  });

  test('cria artigo com sucesso quando dados são válidos', async () => {
    const req = {
      method: 'POST',
      headers: { authorization: 'Bearer test-token' },
      body: {
        titulo: 'Meu Artigo',
        slug: 'meu-artigo',
        conteudo: 'Conteúdo completo do artigo',
        resumo: 'Resumo',
        autor: 'Autor'
      }
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ message: 'Artigo criado com sucesso', data: [{ id: 1 }] });
  });
});
