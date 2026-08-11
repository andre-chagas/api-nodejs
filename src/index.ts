// Importar a biblioteca Express
import express from "express";

// Importar a biblioteca dotenv para carregar variáveis de ambiente
import dotenv from "dotenv";

// Carregar as variáveis de ambiente do arquivo .env
dotenv.config();

// Criar a aplicação Express
const app = express();

// Incluir as Controllers
import login from "./controllers/login.js";

// Criar as rotas
app.use('/', login);


// Iniciar o servidor na porta definida na variável de ambiente
app.listen(process.env.PORT, () => {
  console.log(`Servidor iniciado na porta ${process.env.PORT}: http://localhost:${process.env.PORT}`);
});

