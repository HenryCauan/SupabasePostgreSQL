Estrutura de pastas sugerida

meu-projeto/
├── src/                   # Código-fonte
│   ├── db/                # Conexão com o banco e queries
│   │   └── database.js    # Configuração do banco
│   ├── routes/            # Definição das rotas da API
│   │   └── users.js
│   ├── controllers/       # Lógica de cada rota
│   │   └── usersController.js
│   ├── services/          # Regras de negócio / chamadas ao banco
│   └── app.js             # Configuração do Express
├── .env                   # Variáveis de ambiente (DB, PORT, etc)
├── package.json
└── README.md

🔹 Observações:

src/db → tudo que lida com o banco de dados.

src/routes → define endpoints (/users, /products).

src/controllers → lógica da rota (GET, POST, etc.).

src/services → funções que falam com o banco, podem ser chamadas pelos controllers.

migrations/ → scripts SQL para criar ou alterar tabelas de forma organizada (opcional, mas recomendado).