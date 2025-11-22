import { useState } from "react";
import { CategorialiteForm } from "../components/CategorialiteForm";
import { CategorialiteList } from "../components/CategorialiteList";
import { Container, Row, Col, Card } from "react-bootstrap";

export const CategorialitePage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined);
  const [reloadFlag, setReloadFlag] = useState(false);

  const handleSaved = () => {
    setSelectedId(undefined); // Limpiar formulario
    setReloadFlag((prev) => !prev); // Recargar lista
  };

  return (
    <Container>
      <Row className="mt-3">
        <Col md={4}>
          <Card>
            <Card.Body>
              <h5>{selectedId ? "Editar" : "Crear"} Categoría</h5>
              <CategorialiteForm selectedId={selectedId} onSaved={handleSaved} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={8}>
          <Card>
            <Card.Body>
              <h5>Lista de Categorías</h5>
              <CategorialiteList
                key={reloadFlag ? 1 : 0} // fuerza reload
                onEdit={(id) => setSelectedId(id)}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
