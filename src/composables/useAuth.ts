import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";
import type { LoginPayload, CadastroPayload } from "@/types/auth.types";

export function useAuth() {
  const authStore = useAuthStore();
  const router = useRouter();

  async function login(payload: LoginPayload) {
    await authStore.login(payload);
    await router.push({ name: "receitas" });
  }

  async function cadastro(payload: CadastroPayload) {
    await authStore.cadastro(payload);
    await router.push({ name: "receitas" });
  }

  async function logout() {
    authStore.logout();
    await router.push({ name: "login" });
  }

  return {
    usuario: authStore.usuario,
    isAutenticado: authStore.isAutenticado,
    login,
    cadastro,
    logout,
  };
}
