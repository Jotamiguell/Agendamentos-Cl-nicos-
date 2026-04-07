<template>
  <DashboardView v-if="estaLogado" />
  <LoginView v-else @login-sucesso="verificarLogin" />
</template>

<script setup>
import { ref, onMounted } from 'vue';
import LoginView from './views/LoginView.vue';
import DashboardView from './views/DashboardView.vue';

const estaLogado = ref(false);

const verificarLogin = () => {
  // Verifica se o token existe no "baú" do navegador
  estaLogado.ref = !!localStorage.getItem('token');
  // Força o recarregamento para trocar a tela se necessário
  if(estaLogado.ref) window.location.reload();
};

onMounted(() => {
  estaLogado.value = !!localStorage.getItem('token');
});
</script>