import { createBrowserRouter, redirect } from "react-router";

import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import EventDetail from "./pages/EventDetail";
import axios from "axios";
const baseURL = "http://127.0.0.1:5000/api/events";

export async function getEventList() {
  const response = await axios.get(`${baseURL}`);
  return response.data.data;
}

export async function getEventDetails(id:any) {
  const eventDetail = await axios.get(`${baseURL}/${id}`);
  return eventDetail.data.data;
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
        HydrateFallback: () => <p>Loading Events ...</p>,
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
            loader: async({params}) => {
              return { eventDetail: await getEventDetails(params.id)}
            },
            HydrateFallback: () => <p>Loading Event Details ...</p>,
          }
        ]
      }
    ],
  },
]);

export default router;