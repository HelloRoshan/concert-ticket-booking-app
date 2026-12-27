import { createBrowserRouter } from "react-router";

import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import axios from "axios";

export async function getEventList() {
  const response = await axios.get('http://127.0.0.1:8080/eventslist');
  console.log(response.data)
  return response.data;
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: async() => {
          return { events: await getEventList() }},
        HydrateFallback: () => <p>Loading items...</p>,
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);

export default router;