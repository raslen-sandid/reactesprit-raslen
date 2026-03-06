import React, { useEffect, useState } from "react";
import { getallEvents } from "../service/api";
import { useParams } from "react-router-dom";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    loadEvent();
  }, []);

  const loadEvent = async () => {
    try {
      const result = await getallEvents(id);
      setEvent(result.data);
    } catch {
      setEvent(null);
    }
  };

  if (!event) return <h3>Event does not exist</h3>;

  return (
    <div>
      <h2>{event.title}</h2>
      <p>Date: {event.date}</p>
      <p>Location: {event.location}</p>
    </div>
  );
}

export default EventDetails;