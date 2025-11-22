import { useEffect, useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { Empresa } from "../types/Empresa";
import {
  createEmpresa,
  updateEmpresa,
  getEmpresa
} from "../api/empresaApi";

interface Props {
  selectedNit?: number | null;
  onSaved: () => void;
}

export const EmpresaForm: React.FC<Props> = ({ selectedNit, onSaved }) => {
  const [form, setForm] = useState<Omit<Empresa, "nit">>({
    nombre: "",
    direccion: "",
    telefono: ""
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // ------------------------------------------------
  // 🔥 useEffect: cargar empresa cuando selectedId cambia
  // ------------------------------------------------
  useEffect(() => {
    if (!selectedNit) {
      // Si NO se está editando → limpiar formulario
      setForm({
        nombre: "",
        direccion: "",
        telefono: ""
      });
      return;
    }

    const cargarEmpresa = async () => {
      try {
        const data = await getEmpresa(selectedNit);

        setForm({
          nombre: data.nombre ?? "",
          direccion: data.direccion ?? "",
          telefono: data.telefono ?? ""
        });
      } catch (err) {
        console.error(err);
        setError("Error al cargar la empresa");
      }
    };

    cargarEmpresa();
  }, [selectedNit]);

  // ------------------------------------------------
  // 🔥 Manejo de inputs
  // ------------------------------------------------
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ------------------------------------------------
  // 🔥 Guardar / actualizar
  // ------------------------------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const dto = {
      nombre: form.nombre,
      direccion: form.direccion,
      telefono: form.telefono
    };

    try {
      if (selectedNit) {
        await updateEmpresa(selectedNit, dto);
        setSuccess("Empresa actualizada con éxito");
      } else {
        await createEmpresa(dto);
        setSuccess("Empresa creada con éxito");
      }

      // limpiar form luego de guardar
      setForm({
        nombre: "",
        direccion: "",
        telefono: ""
      });

      onSaved();
    } catch (err) {
      console.error(err);
      setError("Error al guardar la empresa");
    }
  };

  return (
    <div>
      <h3 className="mb-3 text-primary">
        {selectedNit ? "Editar Empresa" : "Registrar Empresa"}
      </h3>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Dirección</Form.Label>
          <Form.Control
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Teléfono</Form.Label>
          <Form.Control
            type="text"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          {selectedNit ? "Actualizar" : "Guardar"}
        </Button>

        {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
        {success && <Alert variant="success" className="mt-3">{success}</Alert>}
      </Form>
    </div>
  );
};
