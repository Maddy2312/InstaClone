import { createBrowserRouter } from "react-router-dom";
import Register from "./features/app/pages/Register.jsx";
import Login from "./features/app/pages/Login.jsx";
import Dashboard from "./features/app/pages/Dashboard.jsx";
import ProfilePage from "./features/app/components/ProfilePage.jsx";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Dashboard />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/Profile",
        element: <ProfilePage />
    },
])