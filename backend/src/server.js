require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('./routes');

const app = express();

// Segurança e Permissões
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}));

// Permitir receber JSON (importante para o Mercado Pago)
app.use(express.json());

// Rotas
app.use('/api', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Backend rodando na porta ${PORT}`);
});