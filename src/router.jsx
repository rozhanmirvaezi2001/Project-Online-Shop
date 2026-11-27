import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import HomePage from "./page/HomePage";
import RegisterFormPage from "./page/RegisterFormPage";
import AboutUsPage from "./page/AboutUsPage";
import ProductsPage from "./page/ProductsPage";
import ProductDetailPage from "./page/ProductDetailPage";
import ErrorPage from "./page/ErrorPage";
import SearchPage from "./page/SearchPage";
import { CartPage } from "./page/CartPage";
import ContactUsPage from "./page/ContactUsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "Login",
        element: <RegisterFormPage />,
      },
      {
        path: "AboutUs",
        element: <AboutUsPage />,
      },
      {
        path: "Products",
        element: <ProductsPage />,
      },
      {
        path: "products/:id",
        element: <ProductDetailPage />,
      },
         {
          path: "Search",
          element: <SearchPage />,
        },
         {
          path: "Cart",
          element: <CartPage />,
        },
        {
          path: "ContactUs",
          element: <ContactUsPage />,
        },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]);

export default router;
