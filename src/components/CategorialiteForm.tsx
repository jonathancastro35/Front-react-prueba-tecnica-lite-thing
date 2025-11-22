import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import { Categorialite } from "../types/Categorialite";
import {
  createCategoria,
  updateCategoria,
  getCategoria,
} from "../api/categorialiteApi";

interface Props {
  selectedId?: number;
  onSaved: () => void;
}

export const CategorialiteForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [categoria, setCategoria] = useState<Categorialite>({
    nombre: "",
  });

  useEffect(() => {
    if (selectedId) {
      getCategoria(selectedId).then((data) => setCategoria(data));
    } else {
      setCategoria({ nombre: "" });
    }
  }, [selectedId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCategoria((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (selectedId) {
        await updateCategoria(selectedId, categoria);
      } else {
        await createCategoria(categoria);
      }
      onSaved();
    } catch (error) {
      console.error("Error al guardar categoría:", error);
      alert("Error al guardar categoría. Revisa la consola.");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          type="text"
          name="nombre"
          value={categoria.nombre}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Button type="submit" variant="primary">
        {selectedId ? "Actualizar" : "Crear"} Categoría
      </Button>
    </Form>
  );
};
