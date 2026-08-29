Especificação de Integração Front-end <-> Back-end (CrochêShop)
Este documento descreve os endpoints necessários para o funcionamento do e-commerce CrochêShop, detalhando os dados que o Front-end enviará (Request) e o que ele espera receber de volta (Response).

Configuração Geral

1. Base URL e CORS
O Front-end está rodando em http://localhost:5173 (ou similar).

O Back-end deve habilitar o CORS (Cross-Origin Resource Sharing) para permitir requisições vindas desta origem.

Exemplo (Node.js/Express):

JavaScript

const cors = require('cors');
app.use(cors()); // Ou app.use(cors({ origin: 'http://localhost:5173' }));
Endpoints

1. Cadastro de Usuário
Cria uma nova conta de usuário no sistema.

Rota: /api/register

Método: POST

Content-Type: application/json

Corpo da Requisição (O que o Front envia):

JSON

{
  "name": "Maria Silva",
  "email": "maria@email.com",
  "password": "senha_secreta_123"
}
Resposta de Sucesso (Esperado - 201 Created):

JSON

{
  "message": "Usuário criado com sucesso!",
  "userId": 1
}
Resposta de Erro (Exemplo):

JSON

{
  "message": "Este e-mail já está cadastrado."
}

2. Login

Autentica o usuário e retorna um token de sessão.

Rota: /api/login

Método: POST

Content-Type: application/json

Corpo da Requisição (O que o Front envia):

JSON

{
  "email": "maria@email.com",
  "password": "senha_secreta_123"
}
Resposta de Sucesso (Esperado - 200 OK): Importante: O objeto user e o token são obrigatórios para o Front manter a sessão.

JSON

{
  "message": "Login realizado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Maria Silva",
    "email": "maria@email.com"
  }
}
Resposta de Erro (Exemplo):

JSON

{
  "message": "E-mail ou senha incorretos."
}

3. Criar Pedido (Checkout)

Recebe os dados completos da compra para processamento.

Rota: /api/orders

Método: POST

Content-Type: application/json

Header (Opcional): Authorization: Bearer <token> (se a rota for protegida)

Corpo da Requisição (O que o Front envia):

JSON

{
  "customer": {
    "name": "João Souza",
    "email": "joao@email.com",
    "id": 1  // (Será null ou undefined se o usuário não estiver logado)
  },
  "address": {
    "cep": "01001-000",
    "street": "Praça da Sé",
    "number": "10",
    "neighborhood": "Sé",
    "city": "São Paulo",
    "state": "SP"
  },
  "payment": {
    "method": "card", // Valores possíveis: "pix" ou "card"
    "cardDetails": {  // Este objeto será null se o método for "pix"
      "number": "1234567812345678",
      "holder": "JOAO SOUZA"
    }
  },
  "items": [
    {
      "id": 1,
      "name": "Ursinho Ted",
      "quantity": 2,
      "price": 59.90
    }
  ],
  "total": 119.80
}
Resposta de Sucesso (Esperado - 201 Created):

JSON

{
  "message": "Pedido recebido com sucesso!",
  "orderId": 1050
}