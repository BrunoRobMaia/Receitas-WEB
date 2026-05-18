<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { receitaService } from "@/services/receita.service";
import { ChevronLeft, Printer, Pencil, Clock, Users } from "lucide-vue-next";
import type { Receita } from "@/types/receita.types";

const route = useRoute();
const receita = ref<Receita | null>(null);
const carregando = ref(true);
const erroImprimir = ref("");

const ingredientesLista = computed(
  () => receita.value?.ingredientes?.split("\n").filter(Boolean) ?? [],
);

async function imprimirReceita() {
  if (!receita.value?.id) return;
  erroImprimir.value = "";
  try {
    const blob = await receitaService.imprimir(receita.value.id);
    const url = URL.createObjectURL(
      new Blob([blob], { type: "application/pdf" }),
    );
    window.open(url, "_blank");
    URL.revokeObjectURL(url);
  } catch {
    erroImprimir.value = "Não foi possível gerar o PDF. Tente novamente.";
  }
}

onMounted(async () => {
  try {
    receita.value = await receitaService.buscarPorId(Number(route.params.id));
  } finally {
    carregando.value = false;
  }
});
</script>

<template>
  <div class="pagina">
    <div class="container">
      <div v-if="carregando" class="estado-centralizado" role="status">
        <div class="spinner" aria-hidden="true"></div>
      </div>

      <template v-else-if="receita">
        <div class="pagina-header">
          <RouterLink
            :to="{ name: 'receitas' }"
            class="btn btn-outline btn-sm btn-voltar"
          >
            <ChevronLeft :size="16" aria-hidden="true" />
            Voltar
          </RouterLink>
          <div class="header-acoes">
            <button class="btn btn-outline btn-sm" @click="imprimirReceita">
              <Printer :size="16" aria-hidden="true" />
              Imprimir PDF
            </button>
            <RouterLink
              :to="`/receitas/${receita.id}/editar`"
              class="btn btn-primary btn-sm"
            >
              <Pencil :size="16" aria-hidden="true" />
              Editar
            </RouterLink>
          </div>
        </div>

        <div v-if="erroImprimir" class="msg-erro" role="alert">
          {{ erroImprimir }}
        </div>

        <div class="card detalhe-card">
          <div class="detalhe-header">
            <span v-if="receita.categoria" class="detalhe-categoria">
              {{ receita.categoria.nome }}
            </span>
            <h1 class="detalhe-titulo">{{ receita.nome || "Sem nome" }}</h1>

            <div class="detalhe-meta">
              <div v-if="receita.tempo_preparo_minutos" class="meta-item">
                <Clock :size="20" class="meta-icon" aria-hidden="true" />
                <div>
                  <p class="meta-label">Tempo</p>
                  <p class="meta-valor">
                    {{ receita.tempo_preparo_minutos }} min
                  </p>
                </div>
              </div>
              <div v-if="receita.porcoes" class="meta-item">
                <Users :size="20" class="meta-icon" aria-hidden="true" />
                <div>
                  <p class="meta-label">Porções</p>
                  <p class="meta-valor">{{ receita.porcoes }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="detalhe-body">
            <section v-if="receita.ingredientes" class="secao">
              <h2 class="secao-titulo">Ingredientes</h2>
              <ul class="ingredientes-lista" aria-label="Lista de ingredientes">
                <li
                  v-for="(ing, i) in ingredientesLista"
                  :key="i"
                  class="ingrediente-item"
                >
                  {{ ing }}
                </li>
              </ul>
            </section>

            <section class="secao">
              <h2 class="secao-titulo">Modo de preparo</h2>
              <div class="modo-preparo">{{ receita.modo_preparo }}</div>
            </section>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.pagina {
  padding: 32px 0;
}

.pagina-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.btn-voltar,
.header-acoes {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-sm {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  font-size: 13px;
}

.detalhe-card {
  max-width: 100%;
  padding: 0;
  overflow: hidden;
}

.detalhe-header {
  padding: 32px 32px 24px;
  border-bottom: 1px solid var(--cinza-200);
}

.detalhe-categoria {
  display: inline-block;
  background: var(--laranja-claro);
  color: var(--laranja-escuro);
  font-size: 12px;
  font-weight: 600;
  padding: 3px 12px;
  border-radius: 20px;
  margin-bottom: 12px;
}

.detalhe-titulo {
  font-family: "Playfair Display", serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 20px;
}

.detalhe-meta {
  display: flex;
  gap: 24px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meta-icon {
  color: var(--spice);
}

.meta-label {
  font-size: 12px;
  color: var(--ink-60);
}

.meta-valor {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
}

.detalhe-body {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.secao-titulo {
  font-family: "Playfair Display", serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 16px;
}

.ingredientes-lista {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ingrediente-item {
  padding: 10px 16px;
  background: var(--cinza-100);
  border-radius: var(--radius-sm);
  font-size: 14px;
  border-left: 3px solid var(--spice);
  color: var(--ink);
}

.modo-preparo {
  font-size: 15px;
  line-height: 1.8;
  color: var(--ink-60);
  white-space: pre-line;
}

.estado-centralizado {
  text-align: center;
  padding: 60px;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--cinza-200);
  border-top-color: var(--spice);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
