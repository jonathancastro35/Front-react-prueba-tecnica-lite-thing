import { useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { ProductocategoriaForm } from "../components/ProductocategoriaForm";
import { ProductocategoriaList } from "../components/ProductocategoriaList";

export const ProductocategoriaPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined);
  const [refreshKey, setRefreshKey] = useState<number>(0); // Para forzar recarga de la lista

  const handleSaved = () => {
    setSelectedId(undefined);       // Limpiar selección al guardar
    setRefreshKey((prev) => prev + 1); // Forzar recarga de la lista
  };

  const handleEdit = (id: number) => {
    setSelectedId(id);
  };

  return (
    <Container className="mt-4">
      <Row>
        <Col md={4}>
          <Card>
            <Card.Body>
              <h5>{selectedId ? "Editar Relación" : "Crear Nueva Relación"}</h5>
              <ProductocategoriaForm selectedId={selectedId} onSaved={handleSaved} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={8}>
          <Card>
            <Card.Body>
              <h5>Lista de Relaciones Producto-Categoría</h5>
              {/* La key fuerza recarga cuando se actualiza */}
              <ProductocategoriaList key={refreshKey} onEdit={handleEdit} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
