import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { Empresa } from "../types/Empresa";
import { getEmpresas, deleteEmpresa } from "../api/empresaApi";

interface Props {
  onEdit: (nit: number) => void;
}

export const EmpresaList: React.FC<Props> = ({ onEdit }) => {
  const [empresas, setEmpresas] = useState<Empresa[]>([]);

  const fetchEmpresas = async () => {
    const data = await getEmpresas();
    setEmpresas(data);
  };

  useEffect(() => {
    fetchEmpresas();
  }, []);

  const handleDelete = async (nit?: number) => {
    if (!nit) return;
    if (!window.confirm("¿Seguro que deseas eliminar esta empresa?")) return;

    await deleteEmpresa(nit);
    fetchEmpresas();
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>NIT</th>
          <th>Nombre</th>
          <th>Dirección</th>
          <th>Teléfono</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {empresas.map((e) => (
          <tr key={e.nit}>
            <td>{e.nit}</td>
            <td>{e.nombre}</td>
            <td>{e.direccion}</td>
            <td>{e.telefono}</td>
            <td>
              <Button
                variant="warning"
                size="sm"
                onClick={() => onEdit(e.nit!)}
              >
                Editar
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(e.nit)}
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
