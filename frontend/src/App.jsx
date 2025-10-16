import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Groups from "./pages/Groups.jsx";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen pb-16 bg-background">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/events" element={<Events />} />
          <Route path="/groups" element={<Groups />} />
        </Routes>

        {/* Navbar inferior estilo Tinder */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 shadow-md">
          <Link to="/">🏠</Link>
          <Link to="/events">📍</Link>
          <Link to="/groups">👥</Link>
          <Link to="/login">🔔</Link>
          <Link to="/profile">👤</Link>
        </nav>
      </div>
    </Router>
  );
}
