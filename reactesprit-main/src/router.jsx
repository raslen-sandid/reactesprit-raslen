import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./Components/RootLayout";
import Events from "./Components/Events";
import EventDetails from "./Components/EventDetails";
import AddEvent from "./Components/AddEvent";
import UpdateEvent from "./Components/UpdateEvent";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Events /> },
      { path: "event/:id", element: <EventDetails /> },
      { path: "add", element: <AddEvent /> },
      { path: "update/:id", element: <UpdateEvent /> }
    ],
  },
]);

export default router;