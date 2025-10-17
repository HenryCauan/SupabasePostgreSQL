// Este arquivo é responsável por configurar e exportar a conexão com o banco de dados PostgreSQL usando o Pool do pacote 'pg'.

import pkg from 'pg'; // Importa o pacote 'pg', que permite a conexão e execução de queries no PostgreSQL.
import dotenv from 'dotenv'; // Importa o pacote 'dotenv', utilizado para gerenciar variáveis de ambiente via arquivo .env.
dotenv.config(); // Carrega as variáveis de ambiente do arquivo .env para serem usadas no processo.

const { Pool } = pkg; // Extrai a classe Pool do pacote 'pg', que permite criar um conjunto de conexões reutilizáveis.

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // Define a string de conexão do banco pegando do arquivo .env (variável DATABASE_URL).
  ssl: { rejectUnauthorized: false } // Configura a conexão para usar SSL sem validar o certificado (necessário, por exemplo, para Supabase ou servidores remotos).
});

pool.connect() // Tenta estabelecer uma conexão inicial com o banco de dados usando o pool.
  .then(() => console.log('✅ Conectado ao banco de dados!')) // Se a conexão for bem-sucedida, exibe mensagem de sucesso no console.
  .catch(err => console.error('Erro ao conectar:', err.message)); // Se houver erro, exibe mensagem de erro no console.

export default pool; // Exporta o objeto pool para ser utilizado em outros arquivos na aplicação para executar queries no banco.
