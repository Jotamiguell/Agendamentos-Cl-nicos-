const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Importar rotas
const authRoutes = require('./src/routes/authRoutes');
app.use('/api/auth', authRoutes);

// Conexão com o Banco de Dados
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ CONECTADO AO MONGODB COM SUCESSO!');
    
    // SÓ LIGA O SERVIDOR DEPOIS QUE O BANCO CONECTAR
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ ERRO CRÍTICO AO CONECTAR NO BANCO:', err.message);
  });