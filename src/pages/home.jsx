import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-100 dark:bg-neutral-900">
      <h1 className="text-4xl font-bold mb-6 text-green-700 dark:text-green-300">
        Bienvenido a mi gran granja
      </h1>

      <p className="mb-6 text-lg text-gray-700 dark:text-gray-300">
        Aquí puedes ver los animales que hay en tu gran granja.
      </p>

      <Link
        to="/farm"
        className="px-6 py-3 text-white bg-green-600 hover:bg-green-700 rounded-xl shadow-md text-lg"
      >
        vamos a la gran granja
      </Link>
    </div>
  );
}
