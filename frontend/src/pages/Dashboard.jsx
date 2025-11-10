import React, { useState, useEffect } from "react";
import TinderCard from "react-tinder-card";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    const others = storedUsers.filter((u) => u.correo !== loggedUser?.correo);
    setUsuarios(others);
  }, []);

  const handleSwipe = (direction, user) => {
    if (direction === "right") {
      toast.success(`¡Le diste like a ${user.nombre}! 💖`);
    }
  };

  if (usuarios.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gradient-to-br from-purple-800 to-pink-500">
        <h2 className="text-xl font-bold mb-2">No hay más personas cerca 😅</h2>
        <p className="text-sm text-gray-200">
          Cuando más usuarios se registren, podrás hacer más matches 🔥
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-800 to-pink-500 text-white">
      <h1 className="text-2xl font-bold mb-4">Busca tu Match 💞</h1>
      <div className="relative w-80 h-[420px]">
        {usuarios.map((user) => (
          <TinderCard
            className="absolute w-full h-full"
            key={user.correo}
            onSwipe={(dir) => handleSwipe(dir, user)}
          >
            <div className="bg-white text-gray-800 rounded-2xl shadow-lg overflow-hidden h-full flex flex-col items-center justify-between">
              <img
                src={user.imagen || "/images/default-avatar.png"}
                alt={user.nombre}
                className="w-full h-3/4 object-cover"
              />
              <div className="p-3 text-center">
                <h2 className="text-lg font-semibold">{user.nombre}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {user.descripcion || "Sin descripción"}
                </p>
              </div>
            </div>
          </TinderCard>
        ))}
      </div>
    </div>
  );
}
