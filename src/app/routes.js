import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// IMPORTA TUS COMPONENTES REALES
import { LandingPage } from "./components/LandingPage";
import { DashboardLayout } from "./components/DashboardLayout";
import { DashboardHome } from "./components/DashboardHome";

// puedes agregar más luego
// import NewAnalysis from "../components/NewAnalysis";
// import Results from "../components/Results";
// import History from "../components/History";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          {/* Agrega más rutas así */}
          {/* <Route path="new-analysis" element={<NewAnalysis />} /> */}
          {/* <Route path="results" element={<Results />} /> */}
          {/* <Route path="history" element={<History />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}