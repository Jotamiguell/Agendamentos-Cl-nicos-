<template>
  <div class="tela-fundo">
    <div class="cartao-login">
      <div class="cabecalho">
        <h2>👋 Bem-vindo de volta!</h2>
        <p>Faça login para acessar o sistema da Clínica</p>
      </div>

      <form @submit.prevent="fazerLogin" class="formulario">
        <div class="campo">
          <label>E-mail</label>
          <input type="email" v-model="credenciais.email" placeholder="seu@email.com" required>
        </div>

        <div class="campo">
          <label>Senha</label>
          <input type="password" v-model="credenciais.senha" placeholder="Sua senha secreta" required>
        </div>

        <button type="submit" class="botao-entrar">Entrar no Sistema</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router'; // 1. IMPORTAR O ROTEADOR

const router = useRouter(); // 2. INICIALIZAR O ROTEADOR

const credenciais = ref({
  email: '',
  senha: ''
});

const fazerLogin = async () => {
  try {
    const resposta = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: credenciais.value.email,
        senha: credenciais.value.senha
      })
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      alert("✅ " + dados.mensagem);
      
      // Salva os dados para o sistema saber que você está logado
      localStorage.setItem('token', dados.token);
      localStorage.setItem('usuario', JSON.stringify(dados.usuario)); 

      // 👇 ESTA LINHA É O SEGREDO: Ela força a ida para o Dashboard sem precisar recarregar
      window.location.href = '/dashboard'; 

    } else {
      alert("❌ Ops: " + dados.erro);
    }

  } catch (erro) {
    console.error(erro);
    alert("❌ Erro de conexão com o servidor!");
  }
};
</script>

<style scoped>
/* Aproveitando o mesmo estilo bonito do seu cadastro! */
.tela-fundo {
  min-height: 100vh;
  background-color: #f0f4f8;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.cartao-login {
  background: white;
  width: 100%;
  max-width: 400px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  padding: 30px;
}

.cabecalho {
  text-align: center;
  margin-bottom: 25px;
}

.cabecalho h2 { color: #1a365d; margin: 0 0 5px 0; font-size: 24px; }
.cabecalho p { color: #718096; margin: 0; font-size: 14px; }

.formulario { display: flex; flex-direction: column; gap: 15px; }
.campo { display: flex; flex-direction: column; width: 100%; }

label { font-size: 13px; font-weight: 600; color: #4a5568; margin-bottom: 6px; }
input { padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 14px; outline: none; }
input:focus { border-color: #3182ce; box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1); }

.botao-entrar {
  margin-top: 15px; background-color: #3182ce; color: white; border: none;
  padding: 12px; font-size: 16px; font-weight: bold; border-radius: 6px; cursor: pointer;
}
.botao-entrar:hover { background-color: #2b6cb0; }
</style>