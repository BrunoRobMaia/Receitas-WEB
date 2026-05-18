<script setup lang="ts">
import { ref } from "vue";
import { useAuth } from "@/composables/useAuth";
import {
  User,
  Lock,
  UtensilsCrossed,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-vue-next";
import { isAxiosError } from "axios";
import AuthLayout from "@/layout/AuthLayout.vue";

const { login } = useAuth();

const form = ref({ login: "", senha: "" });
const erro = ref("");
const carregando = ref(false);
const mostrarSenha = ref(false);

async function entrar() {
  erro.value = "";
  carregando.value = true;

  try {
    await login(form.value);
  } catch (e) {
    if (isAxiosError(e)) {
      erro.value = e.response?.data?.message ?? "Login ou senha incorretos";
    } else {
      erro.value = "Ocorreu um erro inesperado. Tente novamente.";
    }
  } finally {
    carregando.value = false;
  }
}
</script>

<template>
  <AuthLayout
    titulo="Bem-vindo de volta"
    subtitulo="Entre na sua conta para continuar"
  >
    <form @submit.prevent="entrar" class="auth-form" novalidate>
      <div class="form-group">
        <label for="login">Login</label>

        <div class="input-wrap">
          <User :size="20" class="input-icon" aria-hidden="true" />

          <input
            id="login"
            v-model="form.login"
            type="text"
            class="form-control has-icon"
            placeholder="Seu login"
            autocomplete="username"
            required
          />
        </div>
      </div>

      <div class="form-group">
        <label for="senha">Senha</label>

        <div class="input-wrap">
          <Lock :size="20" class="input-icon" aria-hidden="true" />

          <input
            id="senha"
            v-model="form.senha"
            :type="mostrarSenha ? 'text' : 'password'"
            class="form-control has-icon has-action"
            placeholder="Sua senha"
            autocomplete="current-password"
            required
          />

          <button
            type="button"
            class="input-action"
            @click="mostrarSenha = !mostrarSenha"
            :aria-label="mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'"
          >
            <Eye v-if="!mostrarSenha" :size="18" aria-hidden="true" />

            <EyeOff v-else :size="18" aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        type="submit"
        class="btn btn-primary btn-block"
        :disabled="carregando"
        :aria-busy="carregando"
      >
        <LoaderCircle
          v-if="carregando"
          :size="16"
          class="btn-spinner"
          aria-hidden="true"
        />

        {{ carregando ? "Entrando..." : "Entrar" }}
      </button>
    </form>

    <template #footer>
      Não tem conta?
      <RouterLink to="/cadastro"> Cadastre-se gratuitamente </RouterLink>
    </template>
  </AuthLayout>
</template>
