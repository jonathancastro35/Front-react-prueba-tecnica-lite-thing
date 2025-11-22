// src/components/OrdenForm.tsx
import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import { ordenLite } from "../types/ordenLite";
import { createOrden, updateOrden, getOrden } from "../api/ordenliteApi";
import { getClientelites } from "../api/clienteliteApi";
import { getProductolites } from "../api/productoliteApi";
import { Clientelite } from "../types/Clientelite";
import { Productolite } from "../types/Productolite";

interface Props {
  selectedId?: number;
  onSaved: () => void;
}

export const OrdenForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [orden, setOrden] = useState<ordenLite>({
    fecha: "",
    clienteId: 0,
    productosIds: []
  });

  const [clientes, setClientes] = useState<Clientelite[]>([]);
  const [productos, setProductos] = useState<Productolite[]>([]);

  useEffect(() => {
    getClientelites().then(setClientes);
    getProductolites().then(setProductos);

    if (selectedId) {
      getOrden(selectedId).then((data) => {
        setOrden({
          ...data,
          fecha: data.fecha ? data.fecha.substring(0, 16) : ""
        });
      });
    } else {
      setOrden({ fecha: "", clienteId: 0, productosIds: [] });
    }
  }, [selectedId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = { ...orden };
    delete (payload as any).id;

    if (selectedId) {
      await updateOrden(selectedId, payload);
    } else {
      await createOrden(payload);
    }

    onSaved();
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Form.Group className="mb-2">
        <Form.Label>Fecha</Form.Label>
        <Form.Control
          type="datetime-local"
          value={orden.fecha}
          onChange={(e) => setOrden(prev => ({ ...prev, fecha: e.target.value }))}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Cliente</Form.Label>
        <Form.Select
          value={orden.clienteId}
          onChange={(e) => setOrden(prev => ({ ...prev, clienteId: Number(e.target.value) }))}
        >
          <option value={0}>Seleccione un cliente</option>
          {clientes.map(c => (
            <option key={c.id} value={c.id}>{c.nombres}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Productos</Form.Label>
        <Form.Select
          multiple
          value={orden.productosIds?.map(String)}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions, opt => Number(opt.value));
            setOrden(prev => ({ ...prev, productosIds: selected }));
          }}
        >
          {productos.map(p => (
            <option key={p.id} value={String(p.id)}>{p.nombre}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="primary">
        {selectedId ? "Actualizar" : "Crear"} Orden
      </Button>
    </Form>
  );
};
