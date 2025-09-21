// src/server.ts
import "dotenv/config";
import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import { runIaQuery } from "./runIaQueryUseCase";
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
  origin: 'http://localhost:4200', // permite solo Angular
  methods: ['GET', 'POST'],       // habilita métodos necesarios
  allowedHeaders: ['Content-Type']
}));

app.use(bodyParser.json());

// GET: /query?q=...
app.get("/query", async (req: Request, res: Response) => {
  try {
    const query = req.query.q as string;
    if (!query) {
      return res.status(400).json({ error: "Falta el parámetro q" });
    }

    const result = await runIaQuery(query);
    res.json({ result });
  } catch (err: any) {
    console.error("❌ Error en GET /query:", err.message);
    res.status(400).json({ error: err});
  }
});

// POST: /query  { "query": "..." }
app.post("/query", async (req: Request, res: Response) => {
  try {
    const { q } = req.body;
    if (!q) {
      return res.status(400).json({ error: "Falta el campo query en el body" });
    }

    const result = await runIaQuery(q);
    res.json({ result });
  } catch (err: any) {
    console.error("❌ Error en GET /query:", err.message);
    res.status(400).json({ error: err});
  }
});

app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});