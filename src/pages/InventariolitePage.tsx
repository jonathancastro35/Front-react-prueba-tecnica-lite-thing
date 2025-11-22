// src/pages/InventariolitePage.tsx
import { Container, Card } from "react-bootstrap";
import { InventarioliteList } from "../components/InventarioliteList";

export const InventariolitePage = () => {
  return (
    <Container className="mt-4">
      <Card className="shadow-sm p-3">
        <h2 className="mb-3 text-center">Inventario</h2>
        <InventarioliteList />
      </Card>
    </Container>
  );
};
