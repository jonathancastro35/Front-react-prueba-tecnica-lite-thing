import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { Productolite } from "../types/Productolite";
import { getProductolites, deleteProductolite } from "../api/productoliteApi";

interface Props {
  onEdit: (id: number) => void;
}

export const ProductoliteList: React.FC<Props> = ({ onEdit }) => {
  const [productolites, setProductolites] = useState<Productolite[]>([]);

  const fetchProductolites = async () => {
    const data = await getProductolites();
    setProductolites(data);
  };

  useEffect(() => {
    fetchProductolites();
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;
    await deleteProductolite(id);
    fetchProductolites();
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Código</th>
          <th>Nombre</th>
          <th>Empresa</th>
          <th>Precio</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productolites.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.codigo}</td>
            <td>{p.nombre}</td>
            <td>{p.empresa}</td>
            <td>{p.precio?.toFixed(2)}</td>
            <td>
              <Button variant="warning" size="sm" onClick={() => onEdit(p.id!)}>
                Editar
              </Button>{" "}
              <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
