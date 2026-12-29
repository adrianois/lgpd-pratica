import Head from 'next/head';
import Link from 'next/link';
import { supabase } from '../../lib/supabaseClient';

export default function ArtigosList({ artigos, erro, q }) {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 p-4 md:p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex justify-between items-center">
          <Link href="/" className="text-blue-600 hover:underline">&larr; Voltar para a Home</Link>
          <h1 className="text-3xl font-bold text-gray-900">Artigos</h1>
        </div>
        {/* Search form */}
        <form method="GET" className="mb-4">
          <input
            name="q"
            placeholder="Buscar artigos..."
            defaultValue={q}
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </form>
        {erro && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            Erro ao carregar artigos: {erro}
          </div>
        )}
        {!erro && artigos && artigos.length === 0 && (
          <p className="text-gray-600">Nenhum artigo encontrado.</p>
        )}
        <div className="space-y-4">
          {artigos && artigos.map((artigo) => (
            <article key={artigo.id} className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                <Link href={`/artigos/${artigo.slug}`} className="hover:text-blue-600">
                  {artigo.titulo}
                </Link>
              </h2>
              {artigo.resumo && <p className="text-gray-600 mb-4">{artigo.resumo}</p>}
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{artigo.autor || 'Equipe'}</span>
                <Link href={`/artigos/${artigo.slug}`} className="text-blue-600 font-medium hover:underline">
                  Ler mais &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export async function getServerSideProps(context) {
  const { q } = context.query;
  let query = supabase.from('artigos').select('*');
  if (q) {
    query = query.ilike('titulo', `%${q}%`);
  }
  const { data: artigos, error } = await query.order('created_at', { ascending: false });

  return {
    props: {
      artigos: artigos || [],
      erro: error ? error.message : null,
      q: q || ''
    },
  };
}
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 p-4 md:p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex justify-between items-center">
          <Link href="/" className="text-blue-600 hover:underline">&larr; Voltar para a Home</Link>
          <h1 className="text-3xl font-bold text-gray-900">Artigos</h1>
        </div>
        {erro && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            Erro ao carregar artigos: {erro}
          </div>
        )}
        {!erro && artigos && artigos.length === 0 && (
          <p className="text-gray-600">Nenhum artigo encontrado.</p>
        )}
        <div className="space-y-4">
          {artigos && artigos.map((artigo) => (
            <article key={artigo.id} className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                <Link href={`/artigos/${artigo.slug}`} className="hover:text-blue-600">
                  {artigo.titulo}
                </Link>
              </h2>
              {artigo.resumo && <p className="text-gray-600 mb-4">{artigo.resumo}</p>}
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{artigo.autor || 'Equipe'}</span>
                <Link href={`/artigos/${artigo.slug}`} className="text-blue-600 font-medium hover:underline">
                  Ler mais &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export async function getServerSideProps(context) {
  const { data: artigos, error } = await supabase
    .from('artigos')
    .select('*')
    .order('created_at', { ascending: false });

  return {
    props: {
      artigos: artigos || [],
      erro: error ? error.message : null,
    },
  };
}
