import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";
import App from "./App.jsx";
import LoginPage from "./components/Loginpage.jsx";
import Homepage from "./components/Homepage.jsx";

const route = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    errorElement: <h1>There is an Error</h1>,
    children: [
      {
        path: "/",
        element: <LoginPage></LoginPage>,
      },
      {
        path: "/home",
        element: <Homepage></Homepage>,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={route}></RouterProvider>
  </StrictMode>
);
