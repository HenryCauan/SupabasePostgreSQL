// Este arquivo define e exporta as rotas relacionadas ao recurso de usuários na aplicação.
// src/routes/users.js

import express from 'express'; // Importa o módulo express para criar rotas e middlewares.
import { getUsers, createUser } from '../controllers/usersController.js'; // Importa os controladores para listar e criar usuários.

const router = express.Router(); // Cria um roteador do Express para organizar as rotas relacionadas a usuários.

// Define a rota GET '/' que chama o controlador getUsers e retorna a lista de usuários.
router.get('/', getUsers); 

// Define a rota POST '/' que chama o controlador createUser e cria um novo usuário.
router.post('/', createUser); 

export default router; // Exporta o roteador para ser utilizado no app principal.
