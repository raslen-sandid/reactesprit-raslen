import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function NavigationBar() {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>ESPRIT Events</Navbar.Brand>

        <Nav className="me-auto">
          <Nav.Link as={NavLink} to="/">Events</Nav.Link>
          <Nav.Link as={NavLink} to="/add">Add new Event</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;