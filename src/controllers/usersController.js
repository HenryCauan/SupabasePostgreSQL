// Este arquivo define e exporta os controladores responsáveis pelas operações da rota /users (listar e criar usuários).

import pool from '../db/database.js'; // Importa o pool para realizar queries no banco de dados PostgreSQL

// Função responsável por buscar todos os usuários do banco e retornar como JSON
export const getUsers = async (req, res) => {
  try {
    // Executa uma query para selecionar todos os usuários, ordenando pelo id em ordem crescente
    const result = await pool.query('SELECT * FROM users ORDER BY id ASC');
    // Envia o array de usuários como resposta JSON para o front-end
    res.json(result.rows); 
  } catch (err) {
    // Se der erro, envia status 500 + mensagem de erro
    res.status(500).json({ error: err.message }); 
  }
};

// Função responsável por criar um novo usuário no banco de dados
export const createUser = async (req, res) => {
  // Extrai os campos name, age, phone e email do corpo da requisição
  const { name, age, phone, email } = req.body; 
  try {
    // Executa a query de inserção, passando os valores dos campos como parâmetros
    const result = await pool.query(
      'INSERT INTO users (name, age, phone, email) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, age, phone, email]
    );
    // Retorna o usuário recém-criado como resposta JSON
    res.json(result.rows[0]);
  } catch (err) {
    // Se der erro, envia status 500 + mensagem de erro
    res.status(500).json({ error: err.message });
  }
};
