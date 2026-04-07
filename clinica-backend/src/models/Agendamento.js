const mongoose = require('mongoose');

const AgendamentoSchema = new mongoose.Schema({
  // Relaciona a consulta com o ID do paciente que já existe no seu banco
  pacienteId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  data: { type: String, required: true },
  hora: { type: String, required: true },
  especialidade: { type: String, required: true },
  // Campo opcional para salvar o alerta de chuva da API de clima
  alertaClima: { type: String } 
});

module.exports = mongoose.model('Agendamento', AgendamentoSchema);