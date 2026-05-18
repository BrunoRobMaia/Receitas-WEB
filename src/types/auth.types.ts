export interface Usuario {
  nome?: string;
  login: string;
}

export interface LoginPayload {
  login: string;
  senha: string;
}

export interface CadastroPayload {
  nome?: string;
  login: string;
  senha: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  usuario: Usuario;
}
