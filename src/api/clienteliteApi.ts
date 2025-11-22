import axios from "axios";
import { Clientelite, LoginDTO } from "../types/Clientelite";

const BASE_URL = "http://localhost:9091/api/cliente";

export const getClientelites = async (): Promise<Clientelite[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};

export const getClientelite = async (id: number): Promise<Clientelite> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

export const createClientelite = async (nuevo: Omit<Clientelite, "id">): Promise<void> => {
  await axios.post(`${BASE_URL}/crear`, nuevo);
};

export const updateClientelite = async (id: number, actualizado: Omit<Clientelite, "id">): Promise<void> => {
  await axios.put(`${BASE_URL}/actualizar/${id}`, actualizado);
};

export const deleteClientelite = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/eliminar/${id}`);
};

export const getClientelitePorUsuario = async (usuario: string): Promise<Clientelite> => {
  const res = await axios.get(`${BASE_URL}/usuario/${usuario}`);
  return res.data;
};


export const loginClientelite = async (loginDTO: LoginDTO): Promise<Clientelite> => {
  const res = await axios.post(`${BASE_URL}/login`, loginDTO);
  return res.data;
};


export const generarInventarioPDF = async (usuario: string): Promise<Blob> => {
  const res = await axios.post(`${BASE_URL}/inventario/pdf`, usuario, {
    responseType: "blob",
  });
  return res.data;
};
