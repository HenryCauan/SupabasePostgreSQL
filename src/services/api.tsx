// Este arquivo define funções para fazer requisições HTTP para a API back-end relacionadas ao recurso 'users' (buscar e criar usuários).

const API_URL = 'http://localhost:3001'; // Define a URL base da API (backend), normalmente o endereço onde o servidor Express está rodando

// Função assíncrona para buscar todos os usuários cadastrados
export const getUsers = async () => {
  try {
    // Faz uma requisição GET para a rota '/users' da API
    const response = await fetch(`${API_URL}/users`);
    // Converte a resposta em JSON e retorna (lista de usuários)
    return await response.json();
  } catch (err) {
    // Caso haja erro, exibe no console e retorna um array vazio
    console.error('Erro ao buscar usuários:', err);
    return [];
  }
};

// Função assíncrona para criar um novo usuário na base de dados
export const createUser = async (user: any) => {
  try {
    // Faz uma requisição POST para a rota '/users', enviando os dados do usuário no corpo
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST', // Define o método HTTP como POST
      headers: { 'Content-Type': 'application/json' }, // Define o header para enviar JSON
      body: JSON.stringify(user), // Converte o objeto user para uma string JSON no corpo da requisição
    });
    // Converte a resposta em JSON e retorna (usuário criado ou erro)
    return await response.json();
  } catch (err) {
    // Caso haja erro, exibe no console e retorna null
    console.error('Erro ao criar usuário:', err);
    return null;
  }
};
