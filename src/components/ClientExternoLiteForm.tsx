// src/components/ClientExternoLiteForm.tsx
import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import { ClientExternoLite } from "../types/ClientExternoLite";
import {
  createClientExternoLite,
  updateClientExternoLite,
  getClientExternoLite,
} from "../api/clientExternoLiteApi";

interface Props {
  selectedId?: number;
  onSaved: () => void;
}

export const ClientExternoLiteForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [form, setForm] = useState<ClientExternoLite>({
    usuario: "",
    password: "",
    nombres: "",
  });

  useEffect(() => {
    if (selectedId) {
      getClientExternoLite(selectedId).then(setForm);
    } else {
      setForm({ usuario: "", password: "", nombres: "" });
    }
  }, [selectedId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = { ...form };
      delete (payload as any).id;

      if (selectedId) {
        await updateClientExternoLite(selectedId, payload);
      } else {
        await createClientExternoLite(payload);
      }

      onSaved();
    } catch (err) {
      console.error("Error guardando ClientExterno:", err);
      alert("Error guardando. Revisa consola.");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>Usuario</Form.Label>
        <Form.Control
          type="text"
          name="usuario"
          value={form.usuario}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Nombres</Form.Label>
        <Form.Control
          type="text"
          name="nombres"
          value={form.nombres}
          onChange={handleChange}
        />
      </Form.Group>

      <Button type="submit" variant="primary" className="mt-2">
        {selectedId ? "Actualizar" : "Crear"} Externo
      </Button>
    </Form>
  );
};
