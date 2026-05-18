import api from "./api";
import type {
  LoginPayload,
  CadastroPayload,
  AuthResponse,
} from "@/types/auth.types";
import { toast } from "vue-sonner";

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>("/api/login", payload);
      toast.success(data.message);
      return data;
    } catch (error: any) {
      toast.error(error.response?.data?.message);
      throw error;
    }
  },

  async cadastro(payload: CadastroPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>(
        "/api/usuario/registrar",
        payload,
      );
      toast.success(data.message);
      return data;
    } catch (error: any) {
      toast.error(error.response?.data?.message);
      throw error;
    }
  },
};
