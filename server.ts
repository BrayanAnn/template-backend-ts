import express from "express";
import routes from "./src/routes/index.js";
import "./src/database/index.js"; // Conecta ao banco

const app = express();

app.use(express.json());
app.use(routes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`🔥 Servidor rodando na porta ${PORT}`));