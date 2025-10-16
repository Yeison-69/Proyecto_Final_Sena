import React from "react";

export default function Groups() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Parches / Amigos 👥</h1>

      <div className="bg-white p-4 rounded-2xl shadow mb-4">
        <h2 className="font-semibold text-lg mb-2">Tus parches</h2>
        <ul className="space-y-2">
          <li className="border p-2 rounded-lg flex justify-between items-center">
            <span>Amigos de conciertos</span>
            <button className="text-primary font-semibold">Ver</button>
          </li>
          <li className="border p-2 rounded-lg flex justify-between items-center">
            <span>Universidad 🎓</span>
            <button className="text-primary font-semibold">Ver</button>
          </li>
        </ul>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="font-semibold text-lg mb-2">Crea un nuevo parche</h2>
        <form className="flex gap-2">
          <input
            type="text"
            placeholder="Nombre del parche"
            className="border rounded-lg px-3 py-2 flex-1"
          />
          <button
            type="submit"
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-[#e63552]"
          >
            +
          </button>
        </form>
      </div>
    </div>
  );
}
