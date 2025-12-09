import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./Comp/Layout/Layout";
import Home from "./Comp/Home/Home";
import About from "./Comp/About/About";
import Protofolio from "./Comp/Protofolio/protofolio";
import Contact from "./Comp/Contact/Contact";
import NotFound from "./Comp/NotFound/NotFound";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/contact", element: <Contact /> },
      { path: "/protoflio", element: <Protofolio /> },
      { path: "/about", element: <About /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={routers}></RouterProvider>
    </>
  );
}

export default App;
