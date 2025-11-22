// src/pages/ClientExternoLoginPage.tsx
import { Container, Row, Col, Card } from "react-bootstrap";
import { ClientExternoLogin } from "../components/ClientExternoLogin";

export const ClientExternoLoginPage: React.FC = () => {
  return (
    <Container className="mt-4">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <Card>
            <Card.Header>Login Cliente Externo</Card.Header>
            <Card.Body>
              <ClientExternoLogin />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
