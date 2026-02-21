const mongoose = require('mongoose')

const MovimentacaoSchema = new mongoose.Schema({
    tipo: {
        type: String,
        enum: ['receita', 'despesa'],
        required: true
    },
    descricao: {
        type: String,
        required: true
    },
    categoria: {
        type: String,
        required: true
    },
    valor: {
        type: Number,
        required: true
    },
    data: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model('Movimentacao', MovimentacaoSchema)
