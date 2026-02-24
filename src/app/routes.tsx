import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Health from "./pages/Health";
import Term from "./pages/Term";
import Car from "./pages/Car";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "health", Component: Health },
      { path: "term", Component: Term },
      { path: "car", Component: Car },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
