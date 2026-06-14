import { createBrowserRouter } from "react-router";
import { Dashboard } from "./components/Dashboard";
import { Analysis } from "./components/Analysis";
import { Results } from "./components/Results";
import { NotFound } from "./components/NotFound";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "analysis", Component: Analysis },
      { path: "results/:id", Component: Results },
      { path: "*", Component: NotFound },
    ],
  },
]);
