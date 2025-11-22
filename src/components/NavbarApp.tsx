import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../index.css'; 

const NavbarApp: React.FC = () => {
  return (
    <Navbar className="navbar-amarillo" expand="lg">


      <Container>
        <Navbar.Brand as={Link} to="/">Clientes</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="me-auto">
        
          
            <Nav.Link as={Link} to="/empresas">Empresas</Nav.Link>
            <Nav.Link as={Link} to="/clientes">Clientes</Nav.Link>
            <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
            <Nav.Link as={Link} to="/categorias">Categorias</Nav.Link>
            <Nav.Link as={Link} to="/productoscategorias">Producto categorias</Nav.Link>
            <Nav.Link as={Link} to="/ordenesproductos">Ordenes productos</Nav.Link>
            <Nav.Link as={Link} to="/inventario">Inventarios</Nav.Link>
            <Nav.Link as={Link} to="/clientesexternos">Clientes-externos</Nav.Link>
            <Nav.Link as={Link} to="/loginclientesexternos">Clientes-login</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarApp;

