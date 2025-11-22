import { useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { ClientExternoLiteForm } from "../components/ClientExternoLiteForm";
import { ClientExternoLiteList } from "../components/ClientExternoLiteList";

export const ClientExternoPage: React.FC = () => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [refreshFlag, setRefreshFlag] = useState(false);

  const handleSaved = () => {
    setEditingId(null);
    setRefreshFlag((prev) => !prev); // Recargar lista
  };

  return (
    <Container className="mt-4">
      <Row>
        <Col md={6}>
          <Card>
            <Card.Header>
              {editingId ? "Editar Cliente Externo" : "Crear Cliente Externo"}
            </Card.Header>
            <Card.Body>
              <ClientExternoLiteForm
                selectedId={editingId ?? undefined}
                onSaved={handleSaved}
              />
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card>
            <Card.Header>Lista de Clientes Externos</Card.Header>
            <Card.Body>
              <ClientExternoLiteList
                refreshFlag={refreshFlag}
                onEdit={(id: number) => setEditingId(id)}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
