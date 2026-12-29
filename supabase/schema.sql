-- Esquema do banco de dados para LGPD na Prática

-- Tabela de Artigos
CREATE TABLE IF NOT EXISTS artigos (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    conteudo TEXT NOT NULL,
    resumo TEXT,
    autor VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Mensagens de Contato
CREATE TABLE IF NOT EXISTS mensagens_contato (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    mensagem TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Páginas Institucionais
CREATE TABLE IF NOT EXISTS paginas_institucionais (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    conteudo TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
