import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Eventos from "../pages/Eventos";
import Participantes from "../pages/Participantes";
import Inscripciones from "../pages/Inscripciones";
import Acerca from "../pages/Acerca";

function AppRoutes() {
  return (
    <div className="container mt-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/participantes" element={<Participantes />} />
        <Route path="/inscripciones" element={<Inscripciones />} />
        <Route path="/acerca" element={<Acerca />} />
      </Routes>
    </div>
  );
}

export default AppRoutes;