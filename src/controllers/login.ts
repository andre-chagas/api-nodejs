// Importar a biblioteca Express
import express, { type Request, type Response } from "express";

// Importar a conexão com o banco de dados
import { AppDataSource } from "../data-source.js";

// Criar a aplicação Express
const router = express.Router();

// Inicializar a conexão com o banco de dados
AppDataSource.initialize()
    .then(() => {
      console.log("Conexão com o banco de dados realizada com sucesso!");
    })
    .catch((error) => {
      console.error("Erro ao conectar com o banco de dados:", error);
    });


// Criar a rota GET principal
router.get("/", (req: Request, res: Response) => {
  res.send("Bem-vindo1!");
});

// Exportar o router para ser usado em outros arquivos
export default router;