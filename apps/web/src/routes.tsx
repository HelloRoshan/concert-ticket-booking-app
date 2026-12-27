import { createBrowserRouter, redirect } from "react-router";

import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import EventDetail from "./pages/EventDetail";
import axios from "axios";
const baseURL = "http://127.0.0.1:8080/";

export async function getEventList() {
  const response = await axios.get(`${baseURL}eventslist`);
  return response.data;
}

export async function getEventDetails(id: number) {
  const eventDetail = await axios.get(`${baseURL}event/${id}`);
  return eventDetail.data;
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
      {
        path: 'event',
        children: [
          {index: true, loader: () => redirect("/")},
          {
            path: ":id",
            Component: EventDetail,
            // loader: getEventDetails,
          }
        ]
      }
    ],
  },
]);

export default router;