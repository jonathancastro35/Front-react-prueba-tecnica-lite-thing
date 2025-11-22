// src/api/inventarioliteApi.ts
import axios from "axios";
import { Inventariolite } from "../types/Inventariolite";

const BASE_URL = "http://localhost:9091/api/inventario";

export const getInventarios = async (): Promise<Inventariolite[]> => {
  const res = await axios.get(`${BASE_URL}/listar`);
  return res.data;
};
