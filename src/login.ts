// Importar a biblioteca Express
import express, { type Request, type Response } from "express";

// Criar a aplicação Express
const app = express();


// Criar a rota GET principal
app.get("/", (req: Request, res: Response) => {
  res.send("Bem-vindo!");
});