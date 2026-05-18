import { toast } from "vue-sonner";
import api from "./api";
import type {
  Receita,
  ReceitaPayload,
  Categoria,
  ReceitaResponse,
} from "@/types/receita.types";

export const receitaService = {
  async listar(filtros?: {
    nome?: string;
    id_categorias?: number;
  }): Promise<Receita[]> {
    const { data } = await api.get<Receita[]>("/api/receitas", {
      params: filtros,
    });
    return data;
  },
  async buscarPorId(id: number): Promise<Receita> {
    const { data } = await api.get<Receita>(`/api/receitas/${id}`);
    return data;
  },

  async imprimir(id: number): Promise<Blob> {
    const { data } = await api.get<Blob>(`/api/receitas/imprimir/${id}`, {
      responseType: "blob",
    });
    return data;
  },

  async criar(payload: ReceitaPayload): Promise<ReceitaResponse> {
    try {
      const { data } = await api.post<ReceitaResponse>(
        "/api/receitas/registrar",
        payload,
      );

      toast.success(data.message);

      return data;
    } catch (error: any) {
      toast.error(error.response.data.message);
      throw error;
    }
  },

  async editar(id: number, payload: ReceitaPayload): Promise<ReceitaResponse> {
    try {
      const { data } = await api.put<ReceitaResponse>(
        `/api/receitas/editar/${id}`,
        payload,
      );
      toast.success(data.message);
      return data;
    } catch (error: any) {
      toast.error(error.response.data.message);
      throw error;
    }
  },

  async deletar(id: number): Promise<void> {
    try {
      const { data } = await api.delete(`/api/receitas/deletar/${id}`);
      toast.success("Receita deletada com sucesso");
      return data;
    } catch (error: any) {
      toast.error(error.response.data.message);
      throw error;
    }
  },

  async listarCategorias(): Promise<Categoria[]> {
    const { data } = await api.get<Categoria[]>("/api/categorias");
    return data;
  },
};
