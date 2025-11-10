import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (!loggedUser) {
      navigate("/login");
      return;
    }
    setUser(loggedUser);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    toast.success("Sesión cerrada correctamente");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-800 to-pink-500 text-white">
      <div className="bg-white text-gray-800 rounded-2xl shadow-lg p-6 w-80 text-center">
        <h2 className="text-xl font-bold mb-4">Tu Perfil</h2>
        <div className="flex flex-col items-center">
          <img
            src={user.imagen || "/images/default-avatar.png"}
            alt="perfil"
            className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-gray-200"
          />
          <h3 className="text-lg font-semibold">{user.nombre}</h3>
          <p className="text-gray-600 mt-2">{user.descripcion || "Sin descripción"}</p>
        </div>

        <div className="mt-6 space-y-3">
          <Link
            to="/edit-profile"
            className="block w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 rounded-lg font-semibold"
          >
            Editar perfil
          </Link>
          <button
            onClick={handleLogout}
            className="w-full bg-gray-300 text-gray-800 py-2 rounded-lg font-semibold"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
}
