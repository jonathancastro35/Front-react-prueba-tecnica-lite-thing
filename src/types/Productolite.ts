export interface Productolite {
  id?: number;
  codigo: string;
  nombre: string;
  caracteristicas?: string;
  precio?: number;
  empresa?: string;
  categoriasIds?: number[];
  ordenesIds?: number[];
}
