import axios from "axios";

const url = "http://localhost:3001/events";

// GET all or one event
export const getallEvents = async (id) => {
  if (id) return await axios.get(`${url}/${id}`);
  return await axios.get(url);
};

// POST add event
export const addEvent = async (event) => {
  return await axios.post(url, event);
};

// PUT update event
export const editEvent = async (id, event) => {
  return await axios.put(`${url}/${id}`, event);
};

// DELETE event
export const deleteEvent = async (id) => {
  return await axios.delete(`${url}/${id}`);
};