import express, { type Request, type Response } from "express";
// Criar a aplicação Express
const app = express();

// Criar a rota GET principal
app.get("/", (req: Request, res: Response) => {
  res.send("Bem-vindo!");
});

// Iniciar o servidor na porta 8080
app.listen(8080, () => {
  console.log("Servidor iniciado na porta 8080B: http://localhost:8080");
});

