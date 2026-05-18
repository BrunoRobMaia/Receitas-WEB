import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { authService } from "@/services/auth.service";
import type {
  LoginPayload,
  CadastroPayload,
  Usuario,
} from "@/types/auth.types";

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(localStorage.getItem("token"));
  const usuario = ref<Usuario | null>(
    JSON.parse(localStorage.getItem("usuario") ?? "null"),
  );

  const isAutenticado = computed(() => !!token.value);

  async function login(payload: LoginPayload) {
    const data = await authService.login(payload);
    token.value = data.token;
    usuario.value = data.usuario;
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data.usuario));
  }

  async function cadastro(payload: CadastroPayload) {
    const data = await authService.cadastro(payload);
    token.value = data.token;
    usuario.value = data.usuario;
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data.usuario));
  }

  function logout() {
    token.value = null;
    usuario.value = null;
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  }

  function getToken() {
    return token.value;
  }

  return { usuario, isAutenticado, login, cadastro, logout, getToken };
});
