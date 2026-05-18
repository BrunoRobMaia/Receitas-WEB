import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/login",
    },
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/LoginView.vue"),
      meta: { publica: true },
    },
    {
      path: "/cadastro",
      name: "cadastro",
      component: () => import("@/views/CadastroView.vue"),
      meta: { publica: true },
    },
    {
      path: "/receitas",
      name: "receitas",
      component: () => import("@/views/ReceitasView.vue"),
      meta: { requerAuth: true },
    },
    {
      path: "/receitas/nova",
      name: "nova-receita",
      component: () => import("@/views/ReceitaFormView.vue"),
      meta: { requerAuth: true },
    },
    {
      path: "/receitas/:id/editar",
      name: "editar-receita",
      component: () => import("@/views/ReceitaFormView.vue"),
      meta: { requerAuth: true },
    },
    {
      path: "/receitas/:id",
      name: "ver-receita",
      component: () => import("@/views/ReceitaDetalheView.vue"),
      meta: { requerAuth: true },
    },
  ],
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  const token = localStorage.getItem("token");
  const autenticado = auth.isAutenticado || !!token;

  if (to.meta.requerAuth && !autenticado) {
    return { name: "login" };
  }

  if (to.meta.publica && autenticado) {
    return { name: "receitas" };
  }
});

export default router;
