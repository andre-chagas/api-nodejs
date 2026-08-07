import express, { type Request, type Response } from "express";
// Criar a aplicação Express
const app = express();


// Iniciar o servidor na porta 8080
app.listen(8080, () => {
  console.log("Servidor iniciado na porta 8080: http://localhost:8080");
});

