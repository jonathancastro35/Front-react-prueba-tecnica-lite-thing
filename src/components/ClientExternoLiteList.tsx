import { useState, useEffect } from "react";
import { Table, Button } from "react-bootstrap";
import { ClientExternoLite } from "../types/ClientExternoLite";
import {
  getClientExternoLites,
  deleteClientExternoLite,
} from "../api/clientExternoLiteApi";

interface ClientExternoLiteListProps {
  refreshFlag: boolean;           // Para recargar la lista desde la página
  onEdit: (id: number) => void;   // Callback para editar
}

export const ClientExternoLiteList: React.FC<ClientExternoLiteListProps> = ({
  refreshFlag,
  onEdit,
}) => {
  const [lista, setLista] = useState<ClientExternoLite[]>([]);

  const loadData = () => {
    getClientExternoLites().then(setLista);
  };

  useEffect(() => {
    loadData();
  }, [refreshFlag]); // Se recarga cuando cambie refreshFlag

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Eliminar este cliente externo?")) return;
    await deleteClientExternoLite(id);
    loadData();
  };

  return (
    <Table striped bordered hover className="mt-3">
      <thead>
        <tr>
          <th>ID</th>
          <th>Usuario</th>
          <th>Nombres</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {lista.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.usuario}</td>
            <td>{c.nombres}</td>
            <td>
              <Button
                size="sm"
                variant="warning"
                className="me-2"
                onClick={() => onEdit(c.id!)}
              >
                Editar
              </Button>

              <Button
                size="sm"
                variant="danger"
                onClick={() => handleDelete(c.id!)}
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
