// useRecipe.ts
import { ref, onMounted } from "vue";
import { receitaService } from "@/services/receita.service";
import type { Receita, ReceitaPayload, Categoria } from "@/types/receita.types";

export function useReceitas() {
  const receitas = ref<Receita[]>([]);
  const categorias = ref<Categoria[]>([]);
  const carregando = ref(false);
  const erro = ref<string | null>(null);

  const filtros = ref({
    nome: "",
    id_categorias: undefined as number | undefined,
  });

  async function buscarReceitas() {
    carregando.value = true;
    erro.value = null;
    try {
      const filtrosAtivos: { nome?: string; id_categorias?: number } = {};

      if (filtros.value.nome && filtros.value.nome.trim()) {
        filtrosAtivos.nome = filtros.value.nome.trim();
      }

      if (filtros.value.id_categorias) {
        filtrosAtivos.id_categorias = filtros.value.id_categorias;
      }

      receitas.value = await receitaService.listar(filtrosAtivos);
    } catch {
      erro.value = "Não foi possível carregar as receitas.";
    } finally {
      carregando.value = false;
    }
  }

  async function buscarCategorias() {
    try {
      categorias.value = await receitaService.listarCategorias();
    } catch {
      erro.value = "Não foi possível carregar as categorias.";
    }
  }

  async function criarReceita(payload: ReceitaPayload) {
    await receitaService.criar(payload);
    await buscarReceitas();
  }

  async function atualizarReceita(id: number, payload: ReceitaPayload) {
    await receitaService.editar(id, payload);
    await buscarReceitas();
  }

  async function deletarReceita(id: number) {
    await receitaService.deletar(id);
    receitas.value = receitas.value.filter((r) => r.id !== id);
  }

  async function imprimirReceita(id: number) {
    const blob = await receitaService.imprimir(id);
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
    URL.revokeObjectURL(url);
  }

  function atualizarFiltros(nome: string, categoriaId?: number) {
    filtros.value.nome = nome;
    filtros.value.id_categorias = categoriaId;
    buscarReceitas();
  }

  function limparFiltros() {
    filtros.value.nome = "";
    filtros.value.id_categorias = undefined;
    buscarReceitas();
  }

  onMounted(() => {
    buscarCategorias();
    buscarReceitas();
  });

  return {
    receitas,
    categorias,
    carregando,
    erro,
    filtros,
    buscarReceitas,
    criarReceita,
    atualizarReceita,
    deletarReceita,
    imprimirReceita,
    atualizarFiltros,
    limparFiltros,
  };
}
