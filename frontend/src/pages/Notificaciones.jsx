import React, { useEffect, useState } from "react";

export default function Notificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("notificaciones")) || [];
    setNotificaciones(stored);
  }, []);

  if (notificaciones.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-800 to-pink-500 text-white">
        <h2 className="text-xl font-bold">Sin notificaciones nuevas 🔔</h2>
        <p className="text-sm text-gray-200 mt-2">
          Aquí verás likes, matches y recordatorios de tus eventos.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-800 to-pink-500 text-white p-4">
      <h2 className="text-2xl font-bold text-center mb-6">Notificaciones</h2>
      <div className="space-y-3">
        {notificaciones.map((n, idx) => (
          <div
            key={idx}
            className="bg-white text-gray-800 p-3 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{n.titulo}</p>
              <p className="text-sm text-gray-500">{n.mensaje}</p>
            </div>
            <span className="text-xs text-gray-400">{n.fecha}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
