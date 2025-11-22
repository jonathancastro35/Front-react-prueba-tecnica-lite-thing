// src/components/CategorialiteList.tsx
import { useState, useEffect } from "react";
import { Table, Button } from "react-bootstrap";
import { Categorialite } from "../types/Categorialite";
import { getCategorias, deleteCategoria } from "../api/categorialiteApi";

interface Props {
  onEdit: (id: number) => void;
}

export const CategorialiteList: React.FC<Props> = ({ onEdit }) => {
  const [categorias, setCategorias] = useState<Categorialite[]>([]);

  const fetchCategorias = async () => {
    const data = await getCategorias();
    setCategorias(data);
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Deseas eliminar esta categoría?")) return;
    await deleteCategoria(id);
    fetchCategorias();
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {categorias.map((cat) => (
          <tr key={cat.id}>
            <td>{cat.id}</td>
            <td>{cat.nombre}</td>
            <td>
              <Button
                variant="warning"
                size="sm"
                onClick={() => onEdit(cat.id!)}
                className="me-2"
              >
                Editar
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(cat.id!)}
              >
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
