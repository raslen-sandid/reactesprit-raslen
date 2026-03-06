import React, { useEffect, useState } from "react";
import { getallEvents, deleteEvent } from "../service/api";
import { Link } from "react-router-dom";
import { Row } from "react-bootstrap";
import EventCard from "./EventCard";

export default function Events() {
  const [events, setEvents] = useState([]);

  const loadEvents = async () => {
    try {
      const res = await getallEvents();
      setEvents(res.data);
    } catch (e) {
      console.log("API ERROR:", e?.response?.status, e?.message);
      setEvents([]);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleDelete = async (id) => {
    await deleteEvent(id);
    loadEvents();
  };

  return (
    <div>
      <h2>Events List</h2>
      <Link to="/add">Add Event</Link>

      <Row className="mt-3">
        {events.map((e) => (
          <EventCard key={e.id} event={e} onDelete={handleDelete} />
        ))}
      </Row>
    </div>
  );
}