// src/api/clientExternoLiteApi.ts
import axios from "axios";
import { Empresa } from "../types/Empresa";
import { ClientExternoLite } from "../types/ClientExternoLite";

const BASE_URL = "http://localhost:9091/api/clientexterno";

export const loginClientExterno = async (
  usuario: string,
  password: string
): Promise<Empresa[]> => {
  const response = await axios.post<Empresa[]>(`${BASE_URL}/login`, {
    usuario,
    password,
  });

  return response.data;
};

// Listar todos
export const getClientExternoLites = async (): Promise<ClientExternoLite[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};

// Obtener por ID
export const getClientExternoLite = async (id: number): Promise<ClientExternoLite> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

// Crear
export const createClientExternoLite = async (
  nuevo: Omit<ClientExternoLite, "id">
): Promise<void> => {
  await axios.post(`${BASE_URL}/crear`, nuevo);
};

// Actualizar
export const updateClientExternoLite = async (
  id: number,
  actualizado: Omit<ClientExternoLite, "id">
): Promise<void> => {
  await axios.put(`${BASE_URL}/actualizar/${id}`, actualizado);
};

// Eliminar
export const deleteClientExternoLite = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/eliminar/${id}`);
};
