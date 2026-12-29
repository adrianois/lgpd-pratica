import { createMocks } from 'node-mocks-http';
import ArtigosPage, { getServerSideProps as getArtigosProps } from '../pages/artigos/index';
import SobrePage, { getServerSideProps as getSobreProps } from '../pages/sobre';
import ContatoPage from '../pages/contato';
import React from 'react';
import { render } from '@testing-library/react';

jest.mock('../lib/supabaseClient', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        order: jest.fn().mockResolvedValue({ data: [{ id: 1, titulo: 'Artigo Teste', slug: 'artigo-teste', conteudo: 'Conteudo' }], error: null }),
        eq: () => ({
          single: jest.fn().mockResolvedValue({ data: { titulo: 'Sobre', conteudo: 'Conteudo Sobre' }, error: null })
        })
      })
    })
  }
}));

describe('Testes End-to-End Mobile - Navegação', () => {
  beforeAll(() => {
    // Simula viewport de celular
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 375 });
    Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 667 });
    window.dispatchEvent(new Event('resize'));
  });

  test('Simula navegação na página de artigos pelo celular', async () => {
    const props = { artigos: [{ id: 1, titulo: 'Artigo Teste', slug: 'artigo-teste', resumo: 'Resumo' }], erro: null, q: '' };
    const { container } = render(<ArtigosPage {...props} />);
    expect(container.textContent).toContain('Artigos');
    expect(container.textContent).toContain('Artigo Teste');
  });

  test('Simula navegação na página sobre pelo celular', async () => {
    const props = { pagina: { titulo: 'Sobre', conteudo: 'Conteúdo Sobre' }, erro: null };
    const { container } = render(<SobrePage {...props} />);
    expect(container.textContent).toContain('Sobre');
    expect(container.textContent).toContain('Conteúdo Sobre');
  });

  test('Simula navegação na página de contato pelo celular', async () => {
    const { container } = render(<ContatoPage />);
    expect(container.textContent).toContain('Contato');
    expect(container.textContent).toContain('Nome');
    expect(container.textContent).toContain('E-mail');
  });
});
