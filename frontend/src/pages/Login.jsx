import React from "react";

export default function Login() {
  return (
    <div className="flex flex-col justify-center items-center h-full px-6 pt-10">
      <h1 className="text-3xl font-bold text-primary mb-8">VibeSpot</h1>
      <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg">
        <form className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="password"
            placeholder="Contraseña"
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            className="bg-primary text-white py-2 rounded-lg hover:bg-[#e63552] transition"
          >
            Iniciar Sesión
          </button>
        </form>
        <p className="text-center text-textsec text-sm mt-4">
          ¿No tienes cuenta? <span className="text-primary font-semibold cursor-pointer">Regístrate</span>
        </p>
      </div>
    </div>
  );
}
