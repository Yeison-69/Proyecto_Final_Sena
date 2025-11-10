import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import toast from "react-hot-toast";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function Events() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("eventos")) || [];
    setEventos(stored);
  }, []);

  const handleDelete = (id) => {
    const updated = eventos.filter((e) => e.id !== id);
    setEventos(updated);
    localStorage.setItem("eventos", JSON.stringify(updated));
    toast.success("Evento eliminado");
  };

  if (eventos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-800 to-pink-500 text-white">
        <h2 className="text-xl font-bold mb-2">Aún no hay eventos creados 🎉</h2>
        <p className="text-sm text-gray-200">Crea uno desde la sección “Grupos”.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-800 to-pink-500 text-white">
      <h2 className="text-2xl font-bold text-center py-4">Eventos Cercanos 🎈</h2>
      <MapContainer
        center={[6.2442, -75.5812]}
        zoom={13}
        style={{ height: "300px", width: "100%" }}
        className="rounded-lg shadow-lg mb-6"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap"
        />
        {eventos.map((evento) => (
          <Marker
            key={evento.id}
            position={[evento.lat || 6.2442, evento.lng || -75.5812]}
          >
            <Popup>
              <h3 className="font-semibold">{evento.nombre}</h3>
              <p>{evento.descripcion}</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="grid grid-cols-1 gap-4 px-4 pb-24">
        {eventos.map((evento) => (
          <div
            key={evento.id}
            className="bg-white text-gray-800 rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={evento.imagen || "/images/event-default.jpg"}
              alt={evento.nombre}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{evento.nombre}</h3>
              <p className="text-sm text-gray-600 mt-1">{evento.descripcion}</p>
              <div className="mt-3 flex justify-between">
                <button
                  onClick={() => handleDelete(evento.id)}
                  className="text-sm bg-red-500 text-white px-3 py-1 rounded-lg"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
