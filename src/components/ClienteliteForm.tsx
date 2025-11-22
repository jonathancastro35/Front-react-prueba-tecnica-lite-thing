// src/components/ClienteliteForm.tsx
import { useEffect, useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { Clientelite } from "../types/Clientelite";
import { createClientelite, updateClientelite, getClientelite } from "../api/clienteliteApi";

interface Props {
  selectedId?: number | null;
  onSaved: () => void;
}

export const ClienteliteForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [form, setForm] = useState<Clientelite>({
    usuario: "",
    password: "",
    nombres: "",
    apellidos: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedId) {
      setForm({ usuario: "", password: "", nombres: "", apellidos: "" });
      return;
    }

    const cargarClientelite = async () => {
      try {
        const data = await getClientelite(selectedId);
        setForm({
          usuario: data.usuario ?? "",
          password: "",
          nombres: data.nombres ?? "",
          apellidos: data.apellidos ?? "",
        });
      } catch (err) {
        console.error(err);
        setError("Error al cargar el cliente");
      }
    };

    cargarClientelite();
  }, [selectedId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const dto = {
      usuario: form.usuario,
      password: form.password,
      nombres: form.nombres,
      apellidos: form.apellidos,
    };

    try {
      if (selectedId) {
        await updateClientelite(selectedId, dto);
        setSuccess("Cliente actualizado con éxito");
      } else {
        await createClientelite(dto);
        setSuccess("Cliente creado con éxito");
      }

      setForm({ usuario: "", password: "", nombres: "", apellidos: "" });
      onSaved();
    } catch (err) {
      console.error(err);
      setError("Error al guardar el cliente");
    }
  };

  return (
    <div>
      <h3 className="mb-3 text-primary">
        {selectedId ? "Editar Cliente" : "Registrar Cliente"}
      </h3>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Usuario</Form.Label>
          <Form.Control
            type="text"
            name="usuario"
            value={form.usuario}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required={!selectedId}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Nombres</Form.Label>
          <Form.Control
            type="text"
            name="nombres"
            value={form.nombres}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Apellidos</Form.Label>
          <Form.Control
            type="text"
            name="apellidos"
            value={form.apellidos}
            onChange={handleChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          {selectedId ? "Actualizar" : "Guardar"}
        </Button>

        {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
        {success && <Alert variant="success" className="mt-3">{success}</Alert>}
      </Form>
    </div>
  );
};
