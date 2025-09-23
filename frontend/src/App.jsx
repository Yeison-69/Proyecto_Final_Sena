import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Eventos from "./pages/Eventos";
import Parches from "./pages/Parches";
import Amigos from "./pages/Amigos";
import Mapa from "./pages/Mapa";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

const App = () => {
  const eventosMock = [
    { id: 1, title: "Concierto Rock", description: "Rock en vivo en el parque central" },
    { id: 2, title: "Feria Gastronómica", description: "Prueba los mejores platos locales" },
    { id: 3, title: "Exposición de Arte", description: "Arte moderno de artistas locales" },
  ];

  const parchesMock = [
    { id: 1, title: "Parchando en la playa", description: "Día de playa con amigos" },
    { id: 2, title: "Cine al aire libre", description: "Película al atardecer" },
    { id: 3, title: "Noche de juegos", description: "Juegos de mesa y snacks" },
  ];

  const handleUnirse = (item) => {
    toast.success(`¡Te uniste a "${item.title}"!`);
    console.log("Unido a:", item);
  };

  return (
    <Router>
      <Navbar />
      <Toaster position="top-right" />
      <div className="p-4">
        <Routes>
          <Route
            path="/"
            element={<Dashboard eventos={eventosMock} parches={parchesMock} onUnirse={handleUnirse} />}
          />
          <Route path="/Eventos" element={<Eventos />} />
          <Route path="/Parches" element={<Parches />} />
          <Route path="/Amigos" element={<Amigos />} />
          <Route path="/Mapa" element={<Mapa />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
