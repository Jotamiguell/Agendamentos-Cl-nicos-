<template>
  <div class="dashboard-container">
    <header class="header">
      <h1>🏥 Painel da Clínica</h1>
      <button @click="sair" class="btn-sair">Sair do Sistema</button>
    </header>

    <main class="conteudo">
      <section class="cartao-agendar">
        <h3>📅 Marcar Nova Consulta</h3>
        <div class="form-agendar">
          <div class="campo-agendar">
            <label>Data:</label>
            <input type="date" v-model="novoAgendamento.data">
          </div>
          <div class="campo-agendar">
            <label>Horário:</label>
            <select v-model="novoAgendamento.hora">
              <option value="" disabled>Selecione</option>
              <option value="08:00">08:00</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              <option value="14:00">14:00</option>
              <option value="15:00">15:00</option>
            </select>
          </div>
          <div class="campo-agendar">
            <label>Especialidade:</label>
            <input type="text" v-model="novoAgendamento.especialidade" placeholder="Ex: Cardiologia">
          </div>
          <button @click="salvarAgendamento" class="btn-agendar">Agendar Agora</button>
        </div>
      </section>

      <section class="secao-lista">
        <h2>🗓️ Consultas Agendadas</h2>
        <table class="tabela">
          <thead>
            <tr>
              <th>Data</th>
              <th>Hora</th>
              <th>Especialidade</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in consultas" :key="c._id">
              <td>{{ c.data }}</td>
              <td>{{ c.hora }}</td>
              <td>{{ c.especialidade }}</td>
              <td>
                <button @click="cancelarConsulta(c._id)" class="btn-cancelar">Desmarcar</button>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="consultas.length === 0">Nenhuma consulta marcada.</p>
      </section>

      <hr class="divisor">

      <section class="secao-lista">
        <h2>👥 Pacientes do Sistema</h2>
        <table class="tabela">
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Perfil</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in pacientes" :key="p._id">
              <td>{{ p.nome }}</td>
              <td>{{ p.email }}</td>
              <td><span class="badge">{{ p.perfil }}</span></td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const pacientes = ref([]);
const consultas = ref([]);
const novoAgendamento = ref({ data: '', hora: '', especialidade: '' });

// 1. Busca Pacientes
const buscarPacientes = async () => {
  const res = await fetch('http://localhost:3000/api/auth/usuarios');
  pacientes.value = await res.json();
};

// 2. Busca Agendamentos (Nova Função!)
const buscarConsultas = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/auth/agendamentos');
    consultas.value = await res.json();
  } catch (error) {
    console.error("Erro ao buscar consultas");
  }
};

// 3. Salva Agendamento
const salvarAgendamento = async () => {
  const usuarioStr = localStorage.getItem('usuario');
  if (!usuarioStr) return alert("Faça login novamente.");
  const usuario = JSON.parse(usuarioStr);

  const dados = {
    pacienteId: usuario.id || usuario._id,
    data: novoAgendamento.value.data,
    hora: novoAgendamento.value.hora,
    especialidade: novoAgendamento.value.especialidade
  };

  const res = await fetch('http://localhost:3000/api/auth/agendar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });

  if (res.ok) {
    alert("✅ Sucesso!");
    novoAgendamento.value = { data: '', hora: '', especialidade: '' };
    buscarConsultas(); // Atualiza a lista na hora
  }
};

const sair = () => { localStorage.clear(); window.location.reload(); };

onMounted(() => {
  buscarPacientes();
  buscarConsultas();
});
</script>

<style scoped>
.dashboard-container { font-family: sans-serif; padding: 20px; color: #fff; background: #121212; min-height: 100vh; }
.header { display: flex; justify-content: space-between; align-items: center; max-width: 900px; margin: 0 auto; border-bottom: 1px solid #333; }
.btn-sair { background: #ff4d4d; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; }

.cartao-agendar { background: #1e1e1e; padding: 20px; border-radius: 10px; max-width: 900px; margin: 20px auto; border: 1px solid #42b883; text-align: center; }
.form-agendar { display: flex; flex-wrap: wrap; gap: 15px; justify-content: center; align-items: flex-end; }
.campo-agendar { display: flex; flex-direction: column; text-align: left; }
.campo-agendar label { font-size: 12px; margin-bottom: 5px; color: #42b883; }
.campo-agendar input, .campo-agendar select { padding: 8px; border-radius: 4px; border: 1px solid #333; background: #252525; color: white; }
.btn-agendar { background: #42b883; color: #121212; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-weight: bold; }

.secao-lista { max-width: 900px; margin: 40px auto; text-align: center; }
.tabela { width: 100%; border-collapse: collapse; background: #1e1e1e; margin-top: 15px; }
.tabela th, .tabela td { border: 1px solid #333; padding: 12px; text-align: left; }
.tabela th { background: #252525; color: #42b883; }

.btn-cancelar { background: #e53e3e; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px; }
.badge { background: #42b883; color: #121212; padding: 4px 8px; border-radius: 4px; font-weight: bold; }
.divisor { margin: 40px auto; border: 0; border-top: 1px solid #333; max-width: 900px; }
</style>