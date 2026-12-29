import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { supabase } from '../lib/supabaseClient';

export default function Sobre({ pagina, erro }) {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 p-4 md:p-8">
      <Head>
        <title>Sobre - LGPD na Prática</title>
        <meta name="description" content="Conheça mais sobre o projeto LGPD na Prática e nossa missão de disseminar conhecimento com privacidade." />
      </Head>
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex justify-between items-center">
          <Link href="/" className="text-blue-600 hover:underline">&larr; Voltar para a Home</Link>
          <h1 className="text-3xl font-bold text-gray-900">{pagina ? pagina.titulo : 'Sobre'}</h1>
        </div>
        {erro && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            Erro ao carregar página: {erro}
          </div>
        )}
        {!erro && !pagina && (
          <p className="text-gray-600">Conteúdo institucional sobre em breve.</p>
        )}
        {pagina && (
          <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
            <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {pagina.conteudo}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export async function getServerSideProps() {
  const { data, error } = await supabase
    .from('paginas_institucionais')
    .select('*')
    .eq('slug', 'sobre')
    .single();

  return {
    props: {
      pagina: data || null,
      erro: error && error.code !== 'PGRST116' ? error.message : null,
    },
  };
}
