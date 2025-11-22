// src/components/OrdenList.tsx
import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { ordenLite } from "../types/ordenLite";
import { getOrdenes, deleteOrden } from "../api/ordenliteApi";
import { getClientelites } from "../api/clienteliteApi";
import { getProductolites } from "../api/productoliteApi";
import { Clientelite } from "../types/Clientelite";
import { Productolite } from "../types/Productolite";

interface Props {
  onEdit: (id: number) => void;
  reload?: boolean; // se disparará cuando cambie
}

export const OrdenList: React.FC<Props> = ({ onEdit, reload }) => {
  const [ordenes, setOrdenes] = useState<ordenLite[]>([]);
  const [clientes, setClientes] = useState<Clientelite[]>([]);
  const [productos, setProductos] = useState<Productolite[]>([]);

  // Cargar datos desde API
  const cargarDatos = async () => {
    try {
      const [ordenesData, clientesData, productosData] = await Promise.all([
        getOrdenes(),
        getClientelites(),
        getProductolites()
      ]);
      setOrdenes(ordenesData);
      setClientes(clientesData);
      setProductos(productosData);
    } catch (err) {
      console.error("Error al cargar datos:", err);
      alert("Error al cargar órdenes, clientes o productos.");
    }
  };

  // Ejecutar al cargar o cuando cambie reload
  useEffect(() => {
    cargarDatos();
  }, [reload]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Seguro que desea eliminar esta orden?")) return;

    try {
      await deleteOrden(id);
      cargarDatos(); // recargar después de eliminar
    } catch (error) {
      console.error("Error al eliminar orden:", error);
      alert("No se pudo eliminar la orden.");
    }
  };

  const getClienteNombre = (clienteId: number) => {
    const cliente = clientes.find(c => c.id === clienteId);
    return cliente ? cliente.nombres : "Desconocido";
  };

  const getProductosNombres = (productosIds?: number[]) => {
    if (!productosIds || productosIds.length === 0) return "Sin productos";
    const nombres = productos
      .filter(p => productosIds.includes(p.id!))
      .map(p => p.nombre);
    return nombres.join(", ");
  };

  return (
    <div>
      <h3 className="mb-3">Listado de Órdenes</h3>

      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>ID</th>
            <th>Fecha</th>
            <th>Cliente</th>
            <th>Productos</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {ordenes.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center">
                No hay órdenes registradas.
              </td>
            </tr>
          ) : (
            ordenes.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.fecha?.replace("T", " ")}</td>
                <td>{getClienteNombre(o.clienteId)}</td>
                <td>{getProductosNombres(o.productosIds)}</td>
                <td>
                  <Button
                    size="sm"
                    variant="warning"
                    className="me-2"
                    onClick={() => onEdit(o.id!)}
                  >
                    Editar
                  </Button>

                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(o.id!)}
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};
