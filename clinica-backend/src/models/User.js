const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true },
  perfil: { type: String, default: 'paciente' }
}, { 
  timestamps: true,
  autoIndex: false // ISSO AQUI é o que impede o timeout no cadastro!
});

module.exports = mongoose.model('User', UserSchema);