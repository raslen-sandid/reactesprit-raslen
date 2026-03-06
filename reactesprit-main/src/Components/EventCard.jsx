import { Card, Button, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function EventCard({ event, onDelete }) {
  return (
    <Col md={4} className="mb-4">
      <Card>
        <Card.Body>
          <Card.Title>
            <Link to={`/event/${event.id}`} style={{ textDecoration: "none" }}>
              {event.title}
            </Link>
          </Card.Title>

          <Card.Text>Date: {event.date}</Card.Text>
          <Card.Text>Location: {event.location}</Card.Text>

          <Link className="btn btn-outline-secondary me-2" to={`/update/${event.id}`}>
            Update
          </Link>

          <Button variant="danger" onClick={() => onDelete(event.id)}>
            Delete
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}