
export interface Clientelite {
  id?: number;
  usuario: string;
  password: string;
  nombres: string;
  apellidos: string;
}

export interface LoginDTO {
  usuario: string;
  password: string;
}

