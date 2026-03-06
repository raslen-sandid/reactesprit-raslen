import React, { useEffect, useState } from "react";
import { getallEvents, editEvent } from "../service/api";
import { useParams, useNavigate } from "react-router-dom";

function UpdateEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    title: "",
    date: "",
    location: ""
  });

  useEffect(() => {
    loadEvent();
  }, []);

  const loadEvent = async () => {
    const result = await getallEvents(id);
    setEvent(result.data);
  };

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await editEvent(id, event);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Update Event</h2>

      <input name="title" value={event.title} onChange={handleChange} />
      <input name="date" type="date" value={event.date} onChange={handleChange} />
      <input name="location" value={event.location} onChange={handleChange} />

      <button type="submit">Update</button>
    </form>
  );
}

export default UpdateEvent;