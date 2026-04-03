import { createBrowserRouter } from "react-router"
import DetailsPage from "./pages/DetailsPage"
import ListPage from "./pages/ListPage"

const router = createBrowserRouter([
  {
    path: "/ra-saga-frontend/",
    children: [
      { index: true, element: <ListPage /> },
      { path: "/ra-saga-frontend/:id/details", element: <DetailsPage /> },
    ],
  },
])

export default router