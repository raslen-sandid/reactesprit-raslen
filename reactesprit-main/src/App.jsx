import { BrowserRouter, Routes, Route } from "react-router-dom";
import Events from "./components/Events";
import EventDetails from "./components/EventDetails";
import AddEvent from "./components/AddEvent";
import UpdateEvent from "./components/UpdateEvent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Events />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/add" element={<AddEvent />} />
        <Route path="/update/:id" element={<UpdateEvent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;