// src/api/productocategoriaApi.ts
import axios from "axios";
import { Productocategoria } from "../types/Productocategoria";

const BASE_URL = "http://localhost:9091/api/producto-categoria";

// CRUD básico
export const getProductocategoria = async (id: number): Promise<Productocategoria> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

export const getProductocategorias = async (): Promise<Productocategoria[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};

export const createProductocategoria = async (pc: Productocategoria): Promise<void> => {
  await axios.post(`${BASE_URL}/crear`, pc);
};

export const updateProductocategoria = async (id: number, pc: Productocategoria): Promise<void> => {
  await axios.put(`${BASE_URL}/actualizar/${id}`, pc);
};

export const deleteProductocategoria = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/eliminar/${id}`);
};

// Obtener categorías de un producto
export const getCategoriasPorProducto = async (productoId: number): Promise<number[]> => {
  const res = await axios.get(`${BASE_URL}/producto/${productoId}/categorias`);
  return res.data;
};

// Obtener productos de una categoría
export const getProductosPorCategoria = async (categoriaId: number): Promise<number[]> => {
  const res = await axios.get(`${BASE_URL}/categoria/${categoriaId}/productos`);
  return res.data;
};
