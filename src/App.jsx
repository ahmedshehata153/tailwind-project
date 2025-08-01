import { Children, useState } from "react";
import Home from "./home";
import About from "./about";
import Contact from "./contact";
import Portofolio from "./portofolio";
import Layout from "./layout";

import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
;

function App() {
  const [count, setCount] = useState(0);
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "portofolio",
          element: <Portofolio />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
