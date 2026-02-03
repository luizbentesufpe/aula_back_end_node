import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import booksRouter from './routes/books';
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";
import path from 'path';


const app = express();
const PORT = 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(cors({ origin: "http://localhost:4200" }));

// 🔥 Headers para permitir imagens do /uploads serem usadas no Angular
app.use("/uploads", (req, res, next) => {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  // opcional: permite cache / etc
  // res.setHeader("Cache-Control", "public, max-age=86400");
  next();
});

app.use('/api/books', booksRouter);

// depois de criar o app = express()
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// servir imagens salvas pelo multer
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// (opcional) ver o JSON puro do openapi
app.get("/api-docs-json", (_req, res) => res.json(swaggerSpec));


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});



