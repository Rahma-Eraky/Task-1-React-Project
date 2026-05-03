import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "./NavBar.css";

function NavBar() {
  return (
    <Navbar expand="lg" className="navbar-wrapper">
      <Container fluid>
        <Navbar.Brand href="#" className="navbar-brand-text">
          <span className="brand-icon"></span>
          SmartZone
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#" className="nav-link-item">
              Home
            </Nav.Link>
            <Nav.Link href="#" className="nav-link-item">
              Shop
            </Nav.Link>
            <Nav.Link href="#" className="nav-link-item">
              Cart
            </Nav.Link>
            <span className="cart-icon ms-1">🛒</span>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
