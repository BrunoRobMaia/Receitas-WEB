<script setup lang="ts">
import { ref } from "vue";
import { useAuth } from "@/composables/useAuth";
import {
  User,
  Lock,
  BadgeCheck,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-vue-next";
import { isAxiosError } from "axios";
import AuthLayout from "@/layout/AuthLayout.vue";

const { cadastro } = useAuth();

const form = ref({ nome: "", login: "", senha: "" });
const erro = ref("");
const carregando = ref(false);
const mostrarSenha = ref(false);

async function cadastrar() {
  erro.value = "";
  carregando.value = true;
  try {
    await cadastro(form.value);
  } catch (e) {
    if (isAxiosError(e)) {
      erro.value =
        e.response?.data?.message ?? "Erro ao criar conta. Tente outro login.";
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
    titulo="Criar conta"
    subtitulo="Preencha os dados para começar"
    textoDeco="Crie sua conta e tenha todas as suas receitas organizadas em um só lugar."
  >
    <form @submit.prevent="cadastrar" class="auth-form" novalidate>
      <div class="form-group">
        <label for="nome"> Nome </label>

        <div class="input-wrap">
          <BadgeCheck :size="20" class="input-icon" aria-hidden="true" />
          <input
            id="nome"
            v-model="form.nome"
            type="text"
            class="form-control has-icon"
            placeholder="Seu nome"
            autocomplete="name"
          />
        </div>
      </div>

      <div class="form-group">
        <label for="login">Login</label>

        <div class="input-wrap">
          <User :size="20" class="input-icon" aria-hidden="true" />
          <input
            id="login"
            v-model="form.login"
            type="text"
            class="form-control has-icon"
            placeholder="Escolha um login"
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
            placeholder="Mínimo 6 caracteres"
            autocomplete="new-password"
            minlength="6"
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

        {{ carregando ? "Criando conta..." : "Criar conta" }}
      </button>
    </form>

    <template #footer>
      Já tem conta?
      <RouterLink to="/login">Entrar</RouterLink>
    </template>
  </AuthLayout>
</template>
