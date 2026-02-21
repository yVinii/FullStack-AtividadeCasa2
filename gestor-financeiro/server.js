import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import transacoesRoutes from "./src/routes/transacoes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Conexão MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB conectado"))
    .catch((err) => console.log(err));

// Rotas
app.use("/transacoes", transacoesRoutes);

// Start servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
