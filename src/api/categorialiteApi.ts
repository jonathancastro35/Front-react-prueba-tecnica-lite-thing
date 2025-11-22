// src/api/categorialiteApi.ts
import axios from "axios";
import { Categorialite } from "../types/Categorialite";

const BASE_URL = "http://localhost:9091/api/categoria";

// GET: Listar todas las categorías
export const getCategorias = async (): Promise<Categorialite[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};

// GET: Buscar categoría por ID
export const getCategoria = async (id: number): Promise<Categorialite> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

// GET: Buscar categoría por nombre
export const getCategoriaPorNombre = async (nombre: string): Promise<Categorialite> => {
  const res = await axios.get(`${BASE_URL}/nombre/${nombre}`);
  return res.data;
};

// POST: Crear nueva categoría
export const createCategoria = async (categoria: Omit<Categorialite, "id">): Promise<void> => {
  await axios.post(`${BASE_URL}/crear`, categoria);
};

// PUT: Actualizar categoría por ID
export const updateCategoria = async (
  id: number,
  categoria: Omit<Categorialite, "id">
): Promise<void> => {
  await axios.put(`${BASE_URL}/actualizar/${id}`, categoria);
};

// DELETE: Eliminar categoría por ID
export const deleteCategoria = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/eliminar/${id}`);
};
