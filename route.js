import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Api from "../components/Api";
import Pokemon from "../components/Pokemon";


export const router = createBrowserRouter([
   {
    path: "/",
    Component: App, // layout wrapper
    children: [
      { index: true, Component: Api },
      { path: "pokemon/:name", Component: Pokemon }
    ],
  },
]);