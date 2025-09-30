'use client';

interface UsuarioProps {
  usuario: {
    id: number;
    nombre: string;
    edad: number;
    ciudad: string;
  };
  saludar: (nombre: string) => void;
}

export default function Usuario({ usuario, saludar }: UsuarioProps) {
  return (
    <div className="border p-4 rounded mb-2 shadow">
      <h2 className="text-xl font-semibold">{usuario.nombre}</h2>
      <p>Edad: {usuario.edad}</p>
      <p>Ciudad: {usuario.ciudad}</p>
      <button
        onClick={() => saludar(usuario.nombre)}
        className="mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Saludar
      </button>
    </div>
  );
}
