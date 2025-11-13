import { createBrowserRouter } from "react-router-dom"
import Home from "./pages/home"
import { Layout } from "./components/Layout"
import CarDetails from "./pages/carDetail"
import Dashboard from "./pages/dashboard"
import New from "./pages/dashboard/new"
import Login from "./pages/login"
import Register from "./pages/register"
import { Private } from "./routes/Private"
import { NotFound } from "./pages/not-found"


const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { 
        path: "/", 
        element: <Home /> 
      },
      { 
        path: "/car/:id", 
        element: <CarDetails /> 
      },
      { 
        path: "/dashboard", 
        element: <Private><Dashboard /></Private>
      },
      { 
        path: "/dashboard/new", 
        element: <Private><New /></Private> 
      },
      {
        path: "/:notFound", 
        element: <NotFound />
      }
    ],
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  }
])

export default router