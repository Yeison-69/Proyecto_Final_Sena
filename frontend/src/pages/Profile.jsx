import React from "react";

export default function Profile() {
  return (
    <div className="flex flex-col items-center px-6 pt-10">
      <div className="w-32 h-32 rounded-full overflow-hidden mb-4">
        <img
          src="https://i.pravatar.cc/150?img=32"
          alt="profile"
          className="w-full h-full object-cover"
        />
      </div>
      <h2 className="text-2xl font-bold">Nombre Usuario</h2>
      <p className="text-textsec">Ciudad, País 🌍</p>

      <div className="mt-6 w-full max-w-sm bg-white p-4 rounded-2xl shadow">
        <h3 className="font-semibold mb-2">Sobre mí</h3>
        <p className="text-textsec text-sm">
          Me encantan los conciertos, los planes espontáneos y conocer gente nueva 🎶✨
        </p>
      </div>
    </div>
  );
}
