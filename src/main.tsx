import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { ThemeProvider } from "@/components/theme-provider";
import {BrowserRouter,Routes, Route} from "react-router-dom";
import App from "./App";
import PortofolioAll from "./components/pages/PortofolioAll";
import PortofolioDetail from "./components/pages/PortofolioDetail";

createRoot(
  document.getElementById("root")!
).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/projects" element={<PortofolioAll />}/>
          <Route path="/project/:id" element={<PortofolioDetail />}/>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);