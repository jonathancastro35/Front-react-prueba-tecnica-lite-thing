// src/components/ProductoliteForm.tsx
import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import { Productolite } from "../types/Productolite";
import { Empresa } from "../types/Empresa";
import { createProductolite, updateProductolite, getProductolite } from "../api/productoliteApi";
import { getEmpresas } from "../api/empresaApi";

interface Props {
  selectedId?: number;
  onSaved: () => void;
}

export const ProductoliteForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [productolite, setProductolite] = useState<Productolite>({
    codigo: "",
    nombre: "",
    caracteristicas: "",
    precio: 0,
    empresa: "",
    categoriasIds: [],
    ordenesIds: [],
  });

  const [empresas, setEmpresas] = useState<Empresa[]>([]);

  // Cargar empresas y producto (si selectedId existe)
  useEffect(() => {
    getEmpresas().then((lista) => setEmpresas(lista));

    if (selectedId) {
      getProductolite(selectedId).then((data) => setProductolite(data));
    } else {
      setProductolite({
        codigo: "",
        nombre: "",
        caracteristicas: "",
        precio: 0,
        empresa: "",
        categoriasIds: [],
        ordenesIds: [],
      });
    }
  }, [selectedId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProductolite((prev) => ({
      ...prev,
      [name]: name === "precio" ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (selectedId) {
        await updateProductolite(selectedId, productolite);
      } else {
        await createProductolite(productolite);
      }
      onSaved();
    } catch (error) {
      console.error("Error al guardar producto:", error);
      alert("Error al guardar producto. Revisa consola.");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>Código</Form.Label>
        <Form.Control
          type="text"
          name="codigo"
          value={productolite.codigo}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          type="text"
          name="nombre"
          value={productolite.nombre}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Características</Form.Label>
        <Form.Control
          as="textarea"
          name="caracteristicas"
          value={productolite.caracteristicas}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Precio</Form.Label>
        <Form.Control
          type="number"
          name="precio"
          value={productolite.precio}
          onChange={handleChange}
          step="0.01"
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Empresa</Form.Label>
        <Form.Select
          name="empresa"
          value={productolite.empresa}
          onChange={handleChange}
          required
        >
          <option value="">-- Selecciona una empresa --</option>
          {empresas.map((e) => (
            <option key={e.nit} value={e.nombre}>
              {e.nombre}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="primary">
        {selectedId ? "Actualizar" : "Crear"} Producto
      </Button>
    </Form>
  );
};
