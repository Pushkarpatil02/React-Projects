import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import { router } from "./utils/route.js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Tanstack from "./components/Tanstack.jsx";

const queryClient = new QueryClient()
createRoot(document.getElementById("root")).render(
  
  <StrictMode>
    {/* <RouterProvider router={router} /> */}
    <QueryClientProvider client={queryClient}>
      <Tanstack />
  </QueryClientProvider>
   </StrictMode> 
);
  
  
