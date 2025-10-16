import React, { useState } from "react";
import TinderCard from "react-tinder-card";

const mockEventos = [
  {
    id: 1,
    nombre: "Concierto Vibes 🎶",
    lugar: "Parque Principal",
    hora: "8:00 PM",
    imagen: "https://picsum.photos/id/1011/400/500",
  },
  {
    id: 2,
    nombre: "Festival de Comida 🍔",
    lugar: "Plaza Central",
    hora: "2:00 PM",
    imagen: "https://picsum.photos/id/1015/400/500",
  },
  {
    id: 3,
    nombre: "Tarde de Cine 🎬",
    lugar: "Centro Cultural",
    hora: "6:00 PM",
    imagen: "https://picsum.photos/id/1025/400/500",
  },
];

export default function Dashboard() {
  const [eventos, setEventos] = useState(mockEventos);
  const [ultimoSwipe, setUltimoSwipe] = useState(null);

  const swiped = (direction, nombre) => {
    setUltimoSwipe(`${nombre} (${direction})`);
  };

  const outOfFrame = (nombre) => {
    console.log(`${nombre} salió de la pantalla`);
  };

  return (
    <div className="flex flex-col items-center pt-6 px-4">
      <h1 className="text-2xl font-bold mb-4">Eventos cerca de ti</h1>

      <div className="relative w-full max-w-sm h-[500px]">
        {eventos.map((evento) => (
          <TinderCard
            className="absolute w-full h-full"
            key={evento.id}
            onSwipe={(dir) => swiped(dir, evento.nombre)}
            onCardLeftScreen={() => outOfFrame(evento.nombre)}
            preventSwipe={["up", "down"]}
          >
            <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden w-full h-full">
              <img
                src={evento.imagen}
                alt={evento.nombre}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                <h2 className="text-xl font-bold">{evento.nombre}</h2>
                <p className="text-sm">{evento.lugar} - {evento.hora}</p>
              </div>
            </div>
          </TinderCard>
        ))}
      </div>

      {ultimoSwipe && (
        <p className="mt-4 text-textsec">
          Última acción: <span className="font-semibold text-primary">{ultimoSwipe}</span>
        </p>
      )}
    </div>
  );
}
