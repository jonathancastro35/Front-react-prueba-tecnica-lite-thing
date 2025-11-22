import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import { Inventariolite } from "../types/Inventariolite";
import { getInventarios } from "../api/inventarioliteApi";

export const InventarioliteList = () => {
  const [lista, setLista] = useState<Inventariolite[]>([]);

  useEffect(() => {
    cargarInventarios();
  }, []);

  const cargarInventarios = async () => {
    try {
      const data = await getInventarios();
      setLista(data);
    } catch (error) {
      console.error("Error al cargar inventario:", error);
      alert("Error al cargar inventario (ver consola)");
    }
  };

  return (
    <>
      <h3 className="mt-3">Inventario</h3>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Empresa</th>
            <th>Precio</th>
            <th>Caracteristicas</th>
          </tr>
        </thead>
        <tbody>
          {lista.map(inv => (
            <tr key={inv.id}>
              <td>{inv.id}</td>
              <td>{inv.nombreProducto}</td>
              <td>{inv.empresa}</td>
              <td>{inv.precio}</td>
              <td>{inv.caracteristicas}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};
