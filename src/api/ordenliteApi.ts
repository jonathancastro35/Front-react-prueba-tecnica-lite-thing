import axios from "axios";
import { ordenLite } from "../types/ordenLite";

const BASE_URL = "http://localhost:9091/api/orden";

// LISTAR todas las órdenes
export const getOrdenes = async (): Promise<ordenLite[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};

// OBTENER orden por ID
export const getOrden = async (id: number): Promise<ordenLite> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

// CREAR orden
export const createOrden = async (orden: ordenLite): Promise<void> => {
  await axios.post(`${BASE_URL}/crear`, orden);
};

// ACTUALIZAR orden
export const updateOrden = async (id: number, orden: ordenLite): Promise<void> => {
  await axios.put(`${BASE_URL}/actualizar/${id}`, orden);
};

// ELIMINAR orden
export const deleteOrden = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/eliminar/${id}`);
};

// OBTENER órdenes por cliente
export const getOrdenesPorCliente = async (clienteId: number): Promise<ordenLite[]> => {
  const res = await axios.get(`${BASE_URL}/cliente/${clienteId}`);
  return res.data;
};
