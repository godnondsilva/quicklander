import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App";
import { Home } from "./pages/Home";
import { Generate } from "./pages/Generate";
import { Templates } from "./pages/Templates";
import { ThemeProvider } from "@/components/ThemeProvider";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "generate",
        element: <Generate />,
      },
      {
        path: "templates",
        element: <Templates />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system">
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
