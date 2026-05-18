<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { receitaService } from "@/services/receita.service";
import { isAxiosError } from "axios";
import { ChevronLeft, LoaderCircle } from "lucide-vue-next";
import type { ReceitaPayload, Categoria } from "@/types/receita.types";
import { toast } from "vue-sonner";

const route = useRoute();
const router = useRouter();

const isEdicao = computed(() => !!route.params.id);
const categorias = ref<Categoria[]>([]);
const salvando = ref(false);
const carregando = ref(true);
const erro = ref("");

const form = ref<ReceitaPayload>({
  nome: "",
  id_categorias: null,
  tempo_preparo_minutos: null,
  porcoes: null,
  modo_preparo: "",
  ingredientes: "",
});

async function salvar() {
  erro.value = "";
  salvando.value = true;

  const payload = {
    ...form.value,
    id_categorias: form.value.id_categorias ?? null,
    tempo_preparo_minutos: form.value.tempo_preparo_minutos ?? null,
    porcoes: form.value.porcoes ?? null,
  };

  try {
    if (isEdicao.value) {
      await receitaService.editar(Number(route.params.id), payload);
    } else {
      await receitaService.criar(payload);
    }

    await router.push({ name: "receitas" });
  } catch (e) {
  } finally {
    salvando.value = false;
  }
}

onMounted(async () => {
  try {
    const [cats, receita] = await Promise.all([
      receitaService.listarCategorias(),
      isEdicao.value
        ? receitaService.buscarPorId(Number(route.params.id))
        : Promise.resolve(null),
    ]);

    categorias.value = cats;

    if (receita) {
      form.value = {
        nome: receita.nome,
        id_categorias: receita.categoria?.id ?? null,
        tempo_preparo_minutos: receita.tempo_preparo_minutos ?? null,
        porcoes: receita.porcoes ?? null,
        modo_preparo: receita.modo_preparo,
        ingredientes: receita.ingredientes,
      };
    }
  } finally {
    carregando.value = false;
  }
});
</script>

<template>
  <div class="pagina">
    <div class="container">
      <div class="pagina-header">
        <RouterLink
          :to="{ name: 'receitas' }"
          class="btn btn-outline btn-sm btn-voltar"
        >
          <ChevronLeft :size="16" aria-hidden="true" />
          Voltar
        </RouterLink>
        <h1 class="pagina-titulo">
          {{ isEdicao ? "Editar Receita" : "Nova Receita" }}
        </h1>
      </div>

      <div v-if="carregando" class="estado-centralizado" role="status">
        <div class="spinner" aria-hidden="true"></div>
        <p>Carregando...</p>
      </div>

      <div v-else class="card form-card">
        <form @submit.prevent="salvar" class="form-receita" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label for="nome">Nome da receita</label>
              <input
                id="nome"
                v-model="form.nome"
                type="text"
                class="form-control"
                placeholder="Ex: Bolo de Chocolate"
                autocomplete="off"
              />
            </div>

            <div class="form-group">
              <label for="categoria">Categoria</label>
              <select
                id="categoria"
                v-model="form.id_categorias"
                class="form-control"
              >
                <option :value="null">Sem categoria</option>
                <option v-for="cat in categorias" :key="cat.id" :value="cat.id">
                  {{ cat.nome }}
                </option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="tempo"
                >Tempo de preparo
                <span class="label-unidade">(minutos)</span></label
              >
              <input
                id="tempo"
                :value="form.tempo_preparo_minutos ?? ''"
                @input="
                  form.tempo_preparo_minutos = (
                    $event.target as HTMLInputElement
                  ).value
                    ? Number(($event.target as HTMLInputElement).value)
                    : null
                "
                type="number"
                min="1"
                class="form-control"
                placeholder="Ex: 30"
              />
            </div>

            <div class="form-group">
              <label for="porcoes">Porções</label>
              <input
                id="porcoes"
                :value="form.porcoes ?? ''"
                @input="
                  form.porcoes = ($event.target as HTMLInputElement).value
                    ? Number(($event.target as HTMLInputElement).value)
                    : null
                "
                type="number"
                min="1"
                class="form-control"
                placeholder="Ex: 4"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="ingredientes">Ingredientes</label>
            <textarea
              id="ingredientes"
              v-model="form.ingredientes"
              class="form-control"
              rows="5"
              placeholder="Liste os ingredientes, um por linha&#10;Ex:&#10;2 xícaras de farinha&#10;1 xícara de açúcar"
            ></textarea>
          </div>

          <div class="form-group">
            <label for="modo-preparo">
              Modo de preparo
              <span class="label-obrigatorio">*</span>
            </label>
            <textarea
              id="modo-preparo"
              v-model="form.modo_preparo"
              class="form-control"
              rows="8"
              placeholder="Descreva o passo a passo do preparo..."
              required
            ></textarea>
          </div>

          <transition name="erro-slide">
            <div v-if="erro" class="msg-erro" role="alert">{{ erro }}</div>
          </transition>

          <div class="form-acoes">
            <RouterLink :to="{ name: 'receitas' }" class="btn btn-outline">
              Cancelar
            </RouterLink>
            <button
              type="submit"
              class="btn btn-primary"
              :disabled="salvando"
              :aria-busy="salvando"
            >
              <LoaderCircle
                v-if="salvando"
                :size="16"
                class="btn-spinner"
                aria-hidden="true"
              />
              {{
                salvando
                  ? "Salvando..."
                  : isEdicao
                    ? "Salvar alterações"
                    : "Criar receita"
              }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pagina {
  padding: 32px 0;
}

.pagina-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.pagina-titulo {
  font-family: "Playfair Display", serif;
  font-size: 26px;
  font-weight: 700;
  color: var(--ink);
}

.btn-voltar {
  display: flex;
  align-items: center;
  gap: 4px;
}

.form-card {
  width: 100%;
}

.form-receita {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.label-unidade {
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-30);
}

.label-obrigatorio {
  color: var(--spice);
  margin-left: 2px;
}

textarea.form-control {
  resize: vertical;
}

.form-acoes {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid var(--cinza-200);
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

.btn-spinner {
  animation: spin 0.75s linear infinite;
  flex-shrink: 0;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.erro-slide-enter-active,
.erro-slide-leave-active {
  transition: all 0.25s ease;
}
.erro-slide-enter-from,
.erro-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 600px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
