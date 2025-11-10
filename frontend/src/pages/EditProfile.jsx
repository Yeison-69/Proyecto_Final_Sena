import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function EditProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (!loggedUser) navigate("/login");
    else setUser(loggedUser);
  }, [navigate]);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("loggedUser", JSON.stringify(user));

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.correo === user.correo ? user : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    toast.success("Perfil actualizado");
    navigate("/profile");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-800 to-pink-500 text-white">
      <div className="bg-white text-gray-800 rounded-2xl shadow-lg p-6 w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Editar Perfil</h2>
        <form onSubmit={handleSave}>
          <input
            type="text"
            placeholder="Nombre"
            value={user.nombre}
            onChange={(e) => setUser({ ...user, nombre: e.target.value })}
            className="border p-2 rounded w-full mb-2"
          />
          <textarea
            placeholder="Descripción"
            value={user.descripcion || ""}
            onChange={(e) => setUser({ ...user, descripcion: e.target.value })}
            className="border p-2 rounded w-full mb-2"
          ></textarea>
          <input
            type="text"
            placeholder="URL de imagen"
            value={user.imagen || ""}
            onChange={(e) => setUser({ ...user, imagen: e.target.value })}
            className="border p-2 rounded w-full mb-3"
          />
          {user.imagen && (
            <img
              src={user.imagen}
              alt="preview"
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
          )}
          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 rounded-lg w-full"
          >
            Guardar cambios
          </button>
        </form>
      </div>
    </div>
  );
}
