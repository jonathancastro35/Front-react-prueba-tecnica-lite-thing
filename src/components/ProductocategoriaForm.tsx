// src/components/ProductocategoriaForm.tsx
import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import { Productocategoria } from "../types/Productocategoria";
import {
  createProductocategoria,
  updateProductocategoria,
  getProductocategoria,
} from "../api/productocategoriaApi";
import { getProductolites } from "../api/productoliteApi";
import { getCategorias } from "../api/categorialiteApi";
import { Productolite } from "../types/Productolite";
import { Categorialite } from "../types/Categorialite";

interface Props {
  selectedId?: number;
  onSaved: () => void;
}

export const ProductocategoriaForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [pc, setPc] = useState<Productocategoria>({
    productoId: 0,
    categoriaId: 0,
  });

  const [productos, setProductos] = useState<Productolite[]>([]);
  const [categorias, setCategorias] = useState<Categorialite[]>([]);

  useEffect(() => {
    getProductolites().then(setProductos);
    getCategorias().then(setCategorias);

    if (selectedId) {
      getProductocategoria(selectedId).then(setPc);
    } else {
      setPc({ productoId: 0, categoriaId: 0 });
    }
  }, [selectedId]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPc((prev) => ({ ...prev, [name]: Number(value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (selectedId) {
        await updateProductocategoria(selectedId, pc);
      } else {
        await createProductocategoria(pc);
      }
      onSaved();
    } catch (error) {
      console.error("Error al guardar relación:", error);
      alert("Error al guardar relación. Revisa consola.");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>Producto</Form.Label>
        <Form.Select name="productoId" value={pc.productoId} onChange={handleChange} required>
          <option value={0}>Seleccione un producto</option>
          {productos.map((p) => (
            <option key={p.id} value={p.id}>{p.nombre}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Categoría</Form.Label>
        <Form.Select name="categoriaId" value={pc.categoriaId} onChange={handleChange} required>
          <option value={0}>Seleccione una categoría</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="primary">
        {selectedId ? "Actualizar" : "Crear"} Relación
      </Button>
    </Form>
  );
};
