import { createBrowserRouter } from "react-router-dom";
import Register from "./features/app/pages/Register.jsx";
import Login from "./features/app/pages/Login.jsx";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Register />
    },
    {
        path: "/login",
        element: <Login />
    },
])