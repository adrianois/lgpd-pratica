import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <Head>
        <title>LGPD na Prática - Início</title>
        <meta name="description" content="Aprenda LGPD na prática, leia artigos e entenda a proteção de dados de forma simples. Nenhum dado de visitante é coletado." />
        <meta name="robots" content="index, follow" />
      </Head>
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Bem‑vindo ao LGPD na Prática
      </h1>
      <p className="text-lg text-gray-600 mb-6">
        Projeto configurado com Next.js, Tailwind CSS e Supabase.
      </p>
      <div className="space-x-4">
        <Link href="/artigos" className="text-blue-600 hover:underline font-medium">Ver Artigos</Link>
        <Link href="/sobre" className="text-blue-600 hover:underline font-medium">Sobre</Link>
        <Link href="/contato" className="text-blue-600 hover:underline font-medium">Contato</Link>
      </div>
    </main>
  );
}