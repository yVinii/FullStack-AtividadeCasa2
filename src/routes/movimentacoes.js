const express = require('express')
const router = express.Router()
const Movimentacao = require('../models/Movimentacao')

// Criar movimentação
router.post('/', async (req, res) => {
    try {
        const movimentacao = await Movimentacao.create(req.body)
        res.status(201).json(movimentacao)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// Listar movimentações (com filtros)
router.get('/', async (req, res) => {
    try {
        const { categoria, tipo, dataInicio, dataFim } = req.query

        let filtro = {}

        if (categoria) filtro.categoria = categoria
        if (tipo) filtro.tipo = tipo

        if (dataInicio || dataFim) {
            filtro.data = {}
            if (dataInicio) filtro.data.$gte = new Date(dataInicio)
            if (dataFim) filtro.data.$lte = new Date(dataFim)
        }

        const movimentacoes = await Movimentacao.find(filtro)

        res.json(movimentacoes)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// Calcular saldo
router.get('/saldo', async (req, res) => {
    try {
        const movimentacoes = await Movimentacao.find()

        let saldo = 0

        movimentacoes.forEach(mov => {
            if (mov.tipo === 'receita') saldo += mov.valor
            else saldo -= mov.valor
        })

        res.json({ saldo })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

module.exports = router
