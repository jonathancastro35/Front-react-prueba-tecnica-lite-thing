export interface Inventariolite {
  id?: number;
  nombreProducto: string;
  empresa?: string;
  precio?: number; // BigDecimal → number
  caracteristicas?: string;
}
