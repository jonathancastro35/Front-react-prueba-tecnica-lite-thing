import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { Clientelite } from "../types/Clientelite";
import { getClientelites, deleteClientelite } from "../api/clienteliteApi";

interface Props {
  onEdit: (id: number) => void;
}

export const ClienteliteList: React.FC<Props> = ({ onEdit }) => {
  const [clientes, setClientes] = useState<Clientelite[]>([]);

  const fetchClientelites = async () => {
    const data = await getClientelites();
    setClientes(data);
  };

  useEffect(() => {
    fetchClientelites();
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (!window.confirm("¿Seguro que deseas eliminar este cliente?")) return;
    await deleteClientelite(id);
    fetchClientelites();
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Usuario</th>
          <th>Nombres</th>
          <th>Apellidos</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.usuario}</td>
            <td>{c.nombres}</td>
            <td>{c.apellidos}</td>
            <td>
              <Button variant="warning" size="sm" onClick={() => onEdit(c.id!)}>Editar</Button>{" "}
              <Button variant="danger" size="sm" onClick={() => handleDelete(c.id)}>Eliminar</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
