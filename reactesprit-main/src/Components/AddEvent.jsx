import React, { useState } from "react";
import { z } from "zod";
import { addEvent } from "../service/api";
import { useNavigate } from "react-router-dom";

// ✅ Schema Zod
const eventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(60, "Title must be at most 60 characters"),
  date: z
    .string()
    .min(1, "Date is required")
    .refine((val) => {
      // val format: YYYY-MM-DD
      const selected = new Date(val);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }, "Date cannot be in the past"),
  location: z
    .string()
    .trim()
    .min(2, "Location must be at least 2 characters")
    .max(60, "Location must be at most 60 characters"),
});

function AddEvent() {
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    title: "",
    date: "",
    location: "",
  });

  const [errors, setErrors] = useState({}); // { title: "...", date: "...", location: "..." }
  const [isLoading, setIsLoading] = useState(false);

  const validateWithZod = (data) => {
    const result = eventSchema.safeParse(data);

    if (result.success) {
      setErrors({});
      return { ok: true, data: result.data };
    }

    // Convert Zod issues to simple object { field: message }
    const fieldErrors = {};
    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    });

    setErrors(fieldErrors);
    return { ok: false };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const next = { ...event, [name]: value };
    setEvent(next);

    // ✅ validation live (optionnel mais pro)
    validateWithZod(next);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const check = validateWithZod(event);
    if (!check.ok) return;

    try {
      setIsLoading(true);
      await addEvent(check.data); // ✅ data validée
      navigate("/");
    } catch (err) {
      // Si json-server down / 404 etc.
      alert("API error: cannot add event (check json-server).");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <h2>Add Event</h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <label>Title</label>
          <input
            name="title"
            placeholder="Title"
            value={event.title}
            onChange={handleChange}
            style={{ width: "100%", padding: 8 }}
          />
          {errors.title && <p style={{ color: "red", margin: "6px 0 0" }}>{errors.title}</p>}
        </div>

        {/* Date */}
        <div style={{ marginBottom: 12 }}>
          <label>Date</label>
          <input
            name="date"
            type="date"
            value={event.date}
            onChange={handleChange}
            style={{ width: "100%", padding: 8 }}
          />
          {errors.date && <p style={{ color: "red", margin: "6px 0 0" }}>{errors.date}</p>}
        </div>

        {/* Location */}
        <div style={{ marginBottom: 12 }}>
          <label>Location</label>
          <input
            name="location"
            placeholder="Location"
            value={event.location}
            onChange={handleChange}
            style={{ width: "100%", padding: 8 }}
          />
          {errors.location && (
            <p style={{ color: "red", margin: "6px 0 0" }}>{errors.location}</p>
          )}
        </div>

        <button type="submit" disabled={isLoading} style={{ padding: "8px 14px" }}>
          {isLoading ? "Adding..." : "Add Event"}
        </button>
      </form>
    </div>
  );
}

export default AddEvent;