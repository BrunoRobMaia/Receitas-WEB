export interface Categoria {
  id: number;
  nome: string;
}

export interface Receita {
  id: number;
  id_usuarios: number;
  id_categorias?: number;
  nome?: string;
  tempo_preparo_minutos?: number;
  porcoes?: number;
  modo_preparo: string;
  ingredientes?: string;
  criado_em: string;
  alterado_em: string;
  categoria?: Categoria;
  message?: string;
}

export interface ReceitaPayload {
  nome?: string;
  id_categorias: number | null;
  tempo_preparo_minutos: number | null;
  porcoes: number | null;
  modo_preparo: string;
  ingredientes?: string;
}
export interface ReceitaResponse {
  receita: Receita[];
  message: string;
}
