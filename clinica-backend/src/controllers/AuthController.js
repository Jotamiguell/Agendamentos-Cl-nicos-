const User = require('../models/user'); 
const Agendamento = require('../models/Agendamento');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

module.exports = {
  // 1. REGISTRO
  async registrar(req, res) {
    try {
      const { nome, email, senha } = req.body;
      const usuario = await User.create({ nome, email, senha });
      return res.status(201).json({ mensagem: "Usuário cadastrado!", usuario });
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao cadastrar" });
    }
  },

  // 2. LOGIN
  async login(req, res) {
    try {
      const { email, senha } = req.body;
      const usuario = await User.findOne({ email });
      if (!usuario) return res.status(400).json({ erro: "E-mail não encontrado!" });
      const senhaValida = await bcrypt.compare(senha, usuario.senha);
      if (!senhaValida) return res.status(400).json({ erro: "Senha incorreta!" });
      const token = jwt.sign({ id: usuario._id }, 'minha_chave_secreta', { expiresIn: '2h' });
      return res.json({ mensagem: "Login efetuado!", token, usuario: { id: usuario._id, nome: usuario.nome, email: usuario.email } });
    } catch (erro) {
      return res.status(500).json({ erro: "Erro no login" });
    }
  },

  // 3. LISTAR PACIENTES
  async listar(req, res) {
    try {
      const usuarios = await User.find().select('-senha');
      return res.json(usuarios);
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao buscar pacientes" });
    }
  },

  // 4. FUNÇÃO DE AGENDAR (A que estava faltando ou com nome errado!)
  async agendar(req, res) {
    try {
      const { pacienteId, data, hora, especialidade } = req.body;
      const novo = await Agendamento.create({ pacienteId, data, hora, especialidade });
      return res.status(201).json({ mensagem: "Consulta agendada!", novo });
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao agendar" });
    }
  },

  // 5. LISTAR AGENDAMENTOS
  async listarAgendamentos(req, res) {
    try {
      const consultas = await Agendamento.find();
      return res.json(consultas);
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao buscar agendamentos" });
    }
  }
};