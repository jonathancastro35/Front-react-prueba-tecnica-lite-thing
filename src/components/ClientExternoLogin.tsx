// src/components/ClientExternoLogin.tsx
import { useState } from "react";
import { Form, Button, Alert, Table } from "react-bootstrap";
import { loginClientExterno } from "../api/clientExternoLiteApi";
import { Empresa } from "../types/Empresa";

export const ClientExternoLogin: React.FC = () => {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const empresasData = await loginClientExterno(usuario, password);
      setEmpresas(empresasData);
    } catch (err: any) {
      setError("Usuario o contraseña incorrectos");
      setEmpresas([]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Login Cliente Externo</h3>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleLogin}>
        <Form.Group className="mb-2">
          <Form.Label>Usuario</Form.Label>
          <Form.Control
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>

        <Button type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </Button>
      </Form>

      {empresas.length > 0 && (
        <div className="mt-4">
          <h5>Empresas disponibles:</h5>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Dirección</th>
                <th>Teléfono</th>
              </tr>
            </thead>
            <tbody>
              {empresas.map((e) => (
                <tr key={e.nit}>
                  <td>{e.nombre}</td>
                  <td>{e.direccion}</td>
                  <td>{e.telefono}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
};

