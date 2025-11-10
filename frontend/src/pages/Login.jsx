import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.correo === correo && u.password === password);

    if (user) {
      localStorage.setItem("loggedUser", JSON.stringify(user));
      toast.success("Inicio de sesión exitoso 🎉");
      navigate("/profile");
    } else {
      toast.error("Correo o contraseña incorrectos");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-800 to-pink-500 text-white">
      <div className="bg-white text-gray-800 p-8 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center mb-6">Iniciar Sesión</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="border p-2 rounded w-full mb-3"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 rounded w-full mb-4"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 rounded-lg w-full"
          >
            Entrar
          </button>
        </form>
        <p className="text-sm text-center mt-3">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-pink-600 font-semibold">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
