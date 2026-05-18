<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { useReceitas } from "@/composables/useRecipe";
import { isAxiosError } from "axios";
import {
  Search,
  Plus,
  Clock,
  Users,
  Pencil,
  Trash2,
  Eye,
  X,
  LoaderCircle,
  Send,
} from "lucide-vue-next";
import type { Receita } from "@/types/receita.types";

const {
  receitas,
  categorias,
  carregando,
  deletarReceita,
  atualizarFiltros,
  limparFiltros,
  filtros,
} = useReceitas();

const buscaLocal = ref(filtros.value.nome);
const categoriaFiltroLocal = ref<number | "">(
  filtros.value.id_categorias || "",
);

const receitaParaDeletar = ref<Receita | null>(null);
const deletando = ref(false);
const erroDeletar = ref("");
let timeoutId: ReturnType<typeof setTimeout> | null = null;

const receitasFiltradas = computed(() => receitas.value);

function buscarComDebounce() {
  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  timeoutId = setTimeout(() => {
    atualizarFiltros(buscaLocal.value, categoriaFiltroLocal.value || undefined);
  }, 500);
}

watch(buscaLocal, () => {
  buscarComDebounce();
});

watch(categoriaFiltroLocal, () => {
  atualizarFiltros(buscaLocal.value, categoriaFiltroLocal.value || undefined);
});

function confirmarDelete(receita: Receita) {
  receitaParaDeletar.value = receita;
  erroDeletar.value = "";
}

async function deletar() {
  if (!receitaParaDeletar.value) return;
  deletando.value = true;
  erroDeletar.value = "";
  try {
    await deletarReceita(receitaParaDeletar.value.id);
    receitaParaDeletar.value = null;
  } catch (e) {
    if (isAxiosError(e)) {
      erroDeletar.value =
        e.response?.data?.message ?? "Erro ao deletar receita.";
    } else {
      erroDeletar.value = "Ocorreu um erro inesperado.";
    }
  } finally {
    deletando.value = false;
  }
}

function limparFiltrosHandler() {
  buscaLocal.value = "";
  categoriaFiltroLocal.value = "";
  limparFiltros();
}
</script>

<template>
  <div class="pagina">
    <div class="container">
      <div class="pagina-header">
        <div>
          <h1 class="pagina-titulo">Minhas Receitas</h1>
          <p class="pagina-subtitulo">
            Gerencie todas as suas receitas favoritas
          </p>
        </div>
        <RouterLink to="/receitas/nova" class="btn btn-primary btn-nova">
          <Plus :size="18" aria-hidden="true" />
          Nova Receita
        </RouterLink>
      </div>

      <div class="filtros card">
        <div class="filtro-busca">
          <Search :size="18" class="filtro-icon" aria-hidden="true" />
          <input
            v-model="buscaLocal"
            type="search"
            class="form-control has-icon"
            placeholder="Buscar receitas..."
            aria-label="Buscar receitas"
          />
          <button
            v-if="buscaLocal"
            class="btn-limpar-busca"
            @click="buscaLocal = ''"
            aria-label="Limpar busca"
          >
            <X :size="16" />
          </button>
        </div>

        <select
          v-model="categoriaFiltroLocal"
          class="form-control filtro-select"
          aria-label="Filtrar por categoria"
        >
          <option value="">Todas as categorias</option>
          <option v-for="cat in categorias" :key="cat.id" :value="cat.id">
            {{ cat.nome }}
          </option>
        </select>

        <button
          v-if="filtros.nome || filtros.id_categorias"
          class="btn btn-outline btn-sm btn-limpar"
          @click="limparFiltrosHandler"
        >
          Limpar filtros
        </button>
      </div>

      <div v-if="filtros.nome || filtros.id_categorias" class="filtros-ativos">
        <span class="filtros-ativos-label">Filtros ativos:</span>
        <span v-if="filtros.nome" class="filtro-tag">
          Busca: "{{ filtros.nome }}"
          <button @click="buscaLocal = ''" class="filtro-tag-remover">×</button>
        </span>
        <span v-if="filtros.id_categorias" class="filtro-tag">
          Categoria:
          {{ categorias.find((c) => c.id === filtros.id_categorias)?.nome }}
          <button @click="categoriaFiltroLocal = ''" class="filtro-tag-remover">
            ×
          </button>
        </span>
      </div>

      <div
        v-if="carregando"
        class="estado-centralizado"
        role="status"
        aria-live="polite"
      >
        <div class="spinner" aria-hidden="true"></div>
        <p>Carregando receitas...</p>
      </div>

      <div v-else-if="receitasFiltradas.length === 0" class="vazio card">
        <div class="vazio-icone" aria-hidden="true">
          <Send :size="64" />
        </div>
        <h2 class="vazio-titulo">Nenhuma receita encontrada</h2>
        <p class="vazio-texto">
          {{
            filtros.nome || filtros.id_categorias
              ? "Nenhuma receita corresponde aos filtros aplicados."
              : "Comece adicionando sua primeira receita!"
          }}
        </p>
        <template v-if="!filtros.nome && !filtros.id_categorias">
          <RouterLink to="/receitas/nova" class="btn btn-primary">
            <Plus :size="16" aria-hidden="true" />
            Adicionar Receita
          </RouterLink>
        </template>
        <button v-else class="btn btn-outline" @click="limparFiltrosHandler">
          Limpar filtros
        </button>
      </div>

      <div v-else class="receitas-grid">
        <article
          v-for="receita in receitasFiltradas"
          :key="receita.id"
          class="receita-card card"
        >
          <div class="receita-topo">
            <span v-if="receita.categoria" class="receita-categoria">
              {{ receita.categoria.nome }}
            </span>
          </div>

          <h3 class="receita-nome">{{ receita.nome || "Sem nome" }}</h3>

          <div class="receita-infos">
            <span v-if="receita.tempo_preparo_minutos" class="info-item">
              <Clock :size="14" aria-hidden="true" />
              {{ receita.tempo_preparo_minutos }} min
            </span>
            <span v-if="receita.porcoes" class="info-item">
              <Users :size="14" aria-hidden="true" />
              {{ receita.porcoes }} porções
            </span>
          </div>

          <p class="receita-preview">
            {{ receita.modo_preparo?.slice(0, 100) }}...
          </p>

          <div class="receita-acoes">
            <RouterLink
              :to="`/receitas/${receita.id}`"
              class="btn btn-outline btn-sm"
              :aria-label="`Ver receita ${receita.nome}`"
            >
              <Eye :size="14" aria-hidden="true" />
              Ver
            </RouterLink>
            <RouterLink
              :to="`/receitas/${receita.id}/editar`"
              class="btn btn-primary btn-sm"
              :aria-label="`Editar receita ${receita.nome}`"
            >
              <Pencil :size="14" aria-hidden="true" />
              Editar
            </RouterLink>
            <button
              class="btn btn-danger btn-sm"
              @click="confirmarDelete(receita)"
              :aria-label="`Deletar receita ${receita.nome}`"
            >
              <Trash2 :size="14" aria-hidden="true" />
              Deletar
            </button>
          </div>
        </article>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="receitaParaDeletar"
        class="modal-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="`Confirmar exclusão de ${receitaParaDeletar.nome}`"
        @click.self="receitaParaDeletar = null"
      >
        <div class="modal card">
          <h3 class="modal-titulo">Confirmar exclusão</h3>
          <p class="modal-texto">
            Deseja realmente deletar
            <strong>{{ receitaParaDeletar.nome }}</strong
            >? Essa ação não pode ser desfeita.
          </p>
          <div v-if="erroDeletar" class="msg-erro" role="alert">
            {{ erroDeletar }}
          </div>
          <div class="modal-acoes">
            <button class="btn btn-outline" @click="receitaParaDeletar = null">
              Cancelar
            </button>
            <button
              class="btn btn-danger"
              @click="deletar"
              :disabled="deletando"
              :aria-busy="deletando"
            >
              <LoaderCircle
                v-if="deletando"
                :size="14"
                class="btn-spinner"
                aria-hidden="true"
              />
              {{ deletando ? "Deletando..." : "Deletar" }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.pagina {
  padding: 32px 0;
}

.pagina-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.pagina-titulo {
  font-family: "Playfair Display", serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--ink);
}

.pagina-subtitulo {
  color: var(--ink-60);
  font-size: 14px;
  margin-top: 4px;
}

.btn-nova {
  display: flex;
  align-items: center;
  gap: 6px;
}

.filtros {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  padding: 16px;
  position: relative;
}

.filtro-busca {
  position: relative;
  flex: 1;
}

.filtro-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--ink-30);
  pointer-events: none;
}

.btn-limpar-busca {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--ink-40);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
}

.btn-limpar-busca:hover {
  background: var(--cinza-100);
  color: var(--ink);
}

.form-control.has-icon {
  padding-left: 40px;
  padding-right: 36px;
  width: 100%;
}

.filtro-select {
  width: 220px;
  flex-shrink: 0;
}

.btn-limpar {
  flex-shrink: 0;
}

.filtros-ativos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  padding: 8px 0;
  align-items: center;
}

.filtros-ativos-label {
  font-size: 13px;
  color: var(--ink-60);
}

.filtro-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--laranja-claro);
  color: var(--laranja-escuro);
  font-size: 13px;
  padding: 4px 8px 4px 12px;
  border-radius: 20px;
}

.filtro-tag-remover {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: var(--laranja-escuro);
  padding: 0 2px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.filtro-tag-remover:hover {
  opacity: 0.7;
}

.receitas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.receita-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.receita-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--sombra-lg);
}

.receita-topo {
  min-height: 24px;
}

.receita-categoria {
  display: inline-block;
  background: var(--laranja-claro);
  color: var(--laranja-escuro);
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
}

.receita-nome {
  font-family: "Playfair Display", serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--ink);
}

.receita-infos {
  display: flex;
  gap: 12px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--ink-60);
}

.receita-preview {
  font-size: 14px;
  color: var(--ink-60);
  line-height: 1.6;
  flex: 1;
}

.receita-acoes {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.btn-sm {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 14px;
  font-size: 13px;
}

.estado-centralizado {
  text-align: center;
  padding: 60px;
  color: var(--ink-60);
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--cinza-200);
  border-top-color: var(--spice);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.vazio {
  text-align: center;
  padding: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.vazio-icone {
  color: var(--ink-30);
}

.vazio-titulo {
  font-family: "Playfair Display", serif;
  font-size: 20px;
  color: var(--ink);
}

.vazio-texto {
  color: var(--ink-60);
  font-size: 14px;
  margin-bottom: 8px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.modal {
  max-width: 400px;
  width: 90%;
  padding: 32px;
}

.modal-titulo {
  font-family: "Playfair Display", serif;
  font-size: 20px;
  color: var(--ink);
  margin-bottom: 12px;
}

.modal-texto {
  color: var(--ink-60);
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 24px;
}

.modal-acoes {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn-spinner {
  animation: spin 0.75s linear infinite;
  flex-shrink: 0;
}

@media (max-width: 600px) {
  .filtros {
    flex-direction: column;
  }
  .filtro-select {
    width: 100%;
  }
  .pagina-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .btn-limpar {
    width: 100%;
  }
}
</style>
