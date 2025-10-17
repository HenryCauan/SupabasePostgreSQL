// Este arquivo é o ponto de entrada principal do backend Express, responsável por configurar middlewares, rotas e iniciar o servidor.

import express from 'express';              // Importa o framework Express para criar o servidor e gerenciar rotas/middlewares.
import cors from 'cors';                    // Importa o middleware CORS para permitir requisições de origens diferentes (front-end separado, por exemplo).
import dotenv from 'dotenv';                // Importa a biblioteca dotenv para ler variáveis de ambiente do arquivo .env.
import userRoutes from './routes/users.js'; // Importa as rotas relacionadas aos usuários (definidas em outro arquivo).

dotenv.config();                            // Carrega as variáveis de ambiente do arquivo .env.

const app = express();                      // Cria uma instância do servidor Express.

app.use(cors());                            // Aplica o middleware CORS, permitindo requisições de outros domínios.
app.use(express.json());                    // Permite que o servidor interprete requisições com corpo em JSON.

app.use('/users', userRoutes);              // Usa as rotas de usuários no endpoint '/users'.

app.listen(process.env.PORT, () => {        // Faz o servidor começar a escutar na porta especificada no .env
  console.log(`🚀 Servidor rodando em http://localhost:${process.env.PORT}`); // Exibe mensagem avisando que o servidor iniciou corretamente.
});
