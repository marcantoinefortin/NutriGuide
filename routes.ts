import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Pricing } from "./pages/Pricing";
import { Service } from "./pages/Service";
import { Support } from "./pages/Support";
import { Reviews } from "./pages/Reviews";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/forfaits",
    Component: Pricing,
  },
  {
    path: "/service",
    Component: Service,
  },
  {
    path: "/assistance",
    Component: Support,
  },
  {
    path: "/avis",
    Component: Reviews,
  },
]);
