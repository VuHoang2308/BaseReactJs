import { createBrowserRouter } from "react-router-dom";
import Login from "../page/Login"
import ErrorPage from "../page/ErrorPage";
import HomePage from "../page/HomePage";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "*",
        element: <ErrorPage />
    },
    {
        path: "/",
        element: <HomePage />,
        errorElement: <ErrorPage />
    }
]);
