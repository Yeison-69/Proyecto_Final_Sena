import React from "react";
import Card from "../components/Card";

const Dashboard = ({ eventos, parches, onUnirse }) => {
  return (
    <div className="p-4 space-y-8">
      {/* Sección Eventos */}
      <section>
        <h1 className="text-3xl font-bold mb-4">Eventos Destacados</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventos.map((evento) => (
            <Card
              key={evento.id}
              title={evento.title}
              description={evento.description}
              image={`https://picsum.photos/400/200?random=${evento.id}`}
            >
              <button
                className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                onClick={() => onUnirse(evento)}
              >
                Unirse
              </button>
            </Card>
          ))}
        </div>
      </section>

      {/* Sección Parches */}
      <section>
        <h1 className="text-3xl font-bold mb-4">Parches Cercanos</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {parches.map((parche) => (
            <Card
              key={parche.id}
              title={parche.title}
              description={parche.description}
              image={`https://picsum.photos/400/200?random=${parche.id + 10}`}
            >
              <button
                className="mt-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                onClick={() => onUnirse(parche)}
              >
                Unirse
              </button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
