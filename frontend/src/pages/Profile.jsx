import React from "react";

const Profile = () => {
  const userMock = {
    name: "Yeison Caro",
    age: 23,
    location: "Medellín, Colombia",
    bio: "Apasionado por el desarrollo de software y los eventos musicales.",
    photo: "https://picsum.photos/300/400", // Foto de perfil
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="bg-white shadow-xl rounded-3xl w-full max-w-sm overflow-hidden">
        <img src={userMock.photo} alt="Perfil" className="w-full h-80 object-cover" />
        <div className="p-6 space-y-3">
          <h1 className="text-2xl font-bold">{userMock.name}, {userMock.age}</h1>
          <p className="text-gray-500">{userMock.location}</p>
          <p className="mt-2">{userMock.bio}</p>
          <div className="flex justify-between mt-4">
            <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
              👍 Me gusta
            </button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
              💬 Chat
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
              ⚡ SuperLike
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
