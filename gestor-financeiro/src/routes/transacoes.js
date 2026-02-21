import express from "express";
import Transacao from "../models/Transacao.js";

const router = express.Router();

// Criar transação
router.post("/", async (req, res) => {
    try {
        const transacao = await Transacao.create(req.body);
        res.status(201).json(transacao);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

// Listar transações (com filtros)
router.get("/", async (req, res) => {
    try {
        const { tipo, categoria, dataInicio, dataFim } = req.query;

        const filtro = {};

        if (tipo) filtro.tipo = tipo;
        if (categoria) filtro.categoria = categoria;

        if (dataInicio || dataFim) {
            filtro.data = {};
            if (dataInicio) filtro.data.$gte = new Date(dataInicio);
            if (dataFim) filtro.data.$lte = new Date(dataFim);
        }

        const transacoes = await Transacao.find(filtro);
        res.json(transacoes);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

// Calcular saldo
router.get("/saldo", async (req, res) => {
    try {
        const receitas = await Transacao.aggregate([
            { $match: { tipo: "receita" } },
            { $group: { _id: null, total: { $sum: "$valor" } } }
        ]);

        const despesas = await Transacao.aggregate([
            { $match: { tipo: "despesa" } },
            { $group: { _id: null, total: { $sum: "$valor" } } }
        ]);

        const totalReceitas = receitas[0]?.total || 0;
        const totalDespesas = despesas[0]?.total || 0;

        res.json({
            receitas: totalReceitas,
            despesas: totalDespesas,
            saldo: totalReceitas - totalDespesas
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

export default router;
