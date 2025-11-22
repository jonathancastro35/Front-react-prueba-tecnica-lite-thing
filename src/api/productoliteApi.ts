// src/api/productoliteApi.ts
import axios from "axios";
import { Productolite } from "../types/Productolite";

const BASE_URL = "http://localhost:9091/api/producto";

// ----------------------
// CRUD Básico
// ----------------------
export const getProductolites = async (): Promise<Productolite[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};

export const getProductolite = async (id: number): Promise<Productolite> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

export const createProductolite = async (nuevo: Omit<Productolite, "id">): Promise<void> => {
  await axios.post(`${BASE_URL}/crear`, nuevo);
};

export const updateProductolite = async (id: number, actualizado: Omit<Productolite, "id">): Promise<void> => {
  await axios.put(`${BASE_URL}/actualizar/${id}`, actualizado);
};

export const deleteProductolite = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/eliminar/${id}`);
};

// ----------------------
// Buscar por código o nombre
// ----------------------
export const getProductolitePorCodigo = async (codigo: string): Promise<Productolite> => {
  const res = await axios.get(`${BASE_URL}/codigo/${codigo}`);
  return res.data;
};

export const getProductolitePorNombre = async (nombre: string): Promise<Productolite> => {
  const res = await axios.get(`${BASE_URL}/nombre/${nombre}`);
  return res.data;
};
