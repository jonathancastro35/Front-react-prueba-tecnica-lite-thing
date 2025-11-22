import { useState, useEffect } from "react";
import { Table, Button } from "react-bootstrap";
import { Productocategoria } from "../types/Productocategoria";
import { getProductocategorias, deleteProductocategoria } from "../api/productocategoriaApi";
import { Productolite } from "../types/Productolite";
import { Categorialite } from "../types/Categorialite";
import { getProductolites } from "../api/productoliteApi";
import { getCategorias } from "../api/categorialiteApi";

interface Props {
  onEdit: (id: number) => void;
}

export const ProductocategoriaList: React.FC<Props> = ({ onEdit }) => {
  const [relaciones, setRelaciones] = useState<Productocategoria[]>([]);
  const [productos, setProductos] = useState<Productolite[]>([]);
  const [categorias, setCategorias] = useState<Categorialite[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [rel, prods, cats] = await Promise.all([
        getProductocategorias(),
        getProductolites(),
        getCategorias()
      ]);
      setRelaciones(rel);
      setProductos(prods);
      setCategorias(cats);
    } catch (error) {
      console.error("Error al cargar relaciones:", error);
      alert("Error al cargar relaciones. Revisa consola.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta relación?")) return;
    try {
      await deleteProductocategoria(id);
      fetchData();
    } catch (error) {
      console.error("Error al eliminar relación:", error);
      alert("Error al eliminar relación. Revisa consola.");
    }
  };

  const getProductoNombre = (id: number) => productos.find(p => p.id === id)?.nombre || "Desconocido";
  const getCategoriaNombre = (id: number) => categorias.find(c => c.id === id)?.nombre || "Desconocida";

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Producto</th>
          <th>Categoría</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {relaciones.map((rel) => (
          <tr key={rel.id}>
            <td>{rel.id}</td>
            <td>{getProductoNombre(rel.productoId)}</td>
            <td>{getCategoriaNombre(rel.categoriaId)}</td>
            <td>
              <Button variant="warning" size="sm" onClick={() => onEdit(rel.id!)}>
                Editar
              </Button>{" "}
              <Button variant="danger" size="sm" onClick={() => handleDelete(rel.id!)}>
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
