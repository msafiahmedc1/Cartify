import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DefaultLayout from "../../layouts/defaultLayout";
import Home from "../../components/home";
import Shop from "../../components/shop";
import About from "../../components/about";
import Contact from "../../components/contact";
import Cart from "../../components/cart";
import ProductDetail from "../../components/productDetail";
import Checkout from "../../components/checkout";
import SignIn from "../../components/signIn";
import SignUp from "../../components/signUp";

const Routes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <DefaultLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "/shop", element: <Shop /> },
        { path: "/about", element: <About /> },
        { path: "/contact", element: <Contact /> },
        { path: "/cart", element: <Cart /> },
        { path: "/product-detail/:id", element: <ProductDetail /> },
        { path: "/checkout", element: <Checkout /> },
      ],
    },
    {
      path: "/sign-in",
      element: <SignIn />,
    },
    {
      path: "/sign-up",
      element: <SignUp />,
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default Routes;
