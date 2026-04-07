<template>
  <div class="tela-fundo">
    <div class="cartao-login">
      <h2>📝 Cadastro de Paciente</h2>
      
      <form @submit.prevent="registrar" class="formulario">
        <div class="campo">
          <label>CEP (Busca automática)</label>
          <input type="text" v-model="paciente.cep" @blur="buscarCEP" placeholder="00000-000">
        </div>

        <div class="campo">
          <label>Rua</label>
          <input type="text" v-model="paciente.rua" readonly placeholder="Preenchido pelo CEP">
        </div>

        <div class="campo">
          <label>Cidade</label>
          <input type="text" v-model="paciente.cidade" readonly>
        </div>
        
        <button type="submit" class="botao-entrar">Finalizar Cadastro</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const paciente = ref({
  nome: '', email: '', senha: '',
  cep: '', rua: '', bairro: '', cidade: '', uf: ''
});

const buscarCEP = async () => {
  const cepLimpo = paciente.value.cep.replace(/\D/g, '');
  if (cepLimpo.length === 8) {
    const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
    const dados = await res.json();
    if (!dados.erro) {
      paciente.value.rua = dados.logradouro;
      paciente.value.bairro = dados.bairro;
      paciente.value.cidade = dados.localidade;
      paciente.value.uf = dados.uf;
    }
  }
};
</script>