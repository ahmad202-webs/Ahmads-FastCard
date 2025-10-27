import React, { memo } from "react";
import Layout from "./pages/layout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/home";
import Concat from "./pages/concat";
import About from "./pages/about";
import Signup from "./pages/signup";
import Liked from "./pages/liked";
import Cart from "./pages/cart";
import Login from "./pages/login";
import Product from "./pages/product";
import Info from "./pages/info";
import Logout from "./pages/logout";
import Fakepage from "./pages/fakepage";
import NotFound from "./pages/notfound/notfound";
import Profile from "./pages/profile";

const App = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "concat",
          element: <Concat />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "signup",
          element: <Signup />,
        },
        {
          path: "liked",
          element: <Liked />,
        },
        {
          path: "cart",
          element: <Cart />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "product",
          element:<Product/>
        },
        {
          path: "/info/:id",
          element:<Info/>
        },
        {
          path: "/logout",
          element:<Logout/>
        },
        {
          path: "/fakepage",
          element:<Fakepage/>
        },
        {
          path: "*",
          element:<NotFound/>
        },
        {
          path: "/profile",
          element:<Profile/>
        }
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default memo(App);
