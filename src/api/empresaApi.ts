// src/api/empresaApi.ts
import axios from "axios";
import { Empresa } from "../types/Empresa";

const BASE_URL = "http://localhost:9091/api/empresa";

// GET: Listar empresas
export const getEmpresas = async (): Promise<Empresa[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};

// GET: Buscar por NIT
export const getEmpresa = async (nit: number): Promise<Empresa> => {
  const res = await axios.get(`${BASE_URL}/${nit}`);
  return res.data;
};

export const createEmpresa = async (
  nueva: Omit<Empresa, "nit">
): Promise<void> => {
  await axios.post(`${BASE_URL}/crear`, {
    nombre: nueva.nombre,
    direccion: nueva.direccion,
    telefono: nueva.telefono
  });
};

// PUT: Actualizar empresa
export const updateEmpresa = async (
  nit: number,
  empresa: Omit<Empresa, "nit">
): Promise<void> => {
  await axios.put(`${BASE_URL}/actualizar/${nit}`, empresa);
};

// DELETE: Eliminar empresa
export const deleteEmpresa = async (nit: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/eliminar/${nit}`);
};
