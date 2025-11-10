import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import EditProfile from "./pages/EditProfile.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Groups from "./pages/Groups.jsx";
import Notificaciones from "./pages/Notificaciones.jsx";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen pb-16 bg-gradient-to-br from-purple-800 to-pink-500 text-white">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/events" element={<Events />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/notifications" element={<Notificaciones />} />
        </Routes>

        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 shadow-md text-xl text-gray-800">
          <Link to="/">🏠</Link>
          <Link to="/events">🎉</Link>
          <Link to="/groups">👥</Link>
          <Link to="/profile">👤</Link>
          <Link to="/notifications">🔔</Link>
        </nav>

        <Toaster position="top-center" />
      </div>
    </Router>
  );
}
