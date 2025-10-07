import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen">
      <header>
        <div className="text-3xl p-4">Menú</div>
        <div>
          <form className="flex p-4 items-center">
            <span className="material-symbols-outlined">search</span>
            <input
              type="text"
              placeholder="Buscar..."
              className="p-2 border-b border-slate-300 w-full"
            />
          </form>
        </div>
      </header>
      <main className="h-full bg-blue-100 rounded-l-4xl p-4">
        <nav className="text-slate-700">
          <div className="flex flex-row overflow-x-auto border-slate-300 items-center">
            <Link
              href="/breakfast"
              className="block p-4 border-b border-slate-300 text-lg font-bold"
            >
              Entradas
            </Link>
            <Link href="/lunch" className="block p-4 border-b border-slate-300">
              Almuerzo
            </Link>
            <Link
              href="/dinner"
              className="block p-4 border-b border-slate-300"
            >
              Cena
            </Link>
            <Link
              href="/drinks"
              className="block p-4 border-b border-slate-300"
            >
              Bebidas
            </Link>
            <Link
              href="/desserts"
              className="block p-4 border-b border-slate-300"
            >
              Postres
            </Link>
          </div>
        </nav>
        <div className="p-4 grid-cols-2 gap-4 grid">
          <div className="flex flex-col bg-white rounded-2xl drop-shadow-xl">
            <div className=" rounded-t-2xl h-36">
              <Image
                src={"/assets/img/ensaladaverde.webp"}
                alt="Salad"
                width={400}
                height={400}
                className="rounded-t-2xl object-cover h-full w-full"
              />
            </div>
            <div className="p-3 text-sm">
              <div className="font-bold">Ensalada verde clásica.</div>
              <div className="flex items-center gap-1 text-blue-400">
                <span className="material-symbols-outlined">
                  clock_loader_10
                </span>
                Prep: 10 min.
              </div>
              <div className="font-bold text-xl">$3.50</div>
            </div>
          </div>
          <div className="flex flex-col bg-white rounded-2xl drop-shadow-xl">
            <div className=" rounded-t-2xl h-36">
              <Image
                src={"/assets/img/papascriollas.jpg"}
                alt="Salad"
                width={400}
                height={400}
                className="rounded-t-2xl object-cover h-full w-full"
              />
            </div>
            <div className="p-3 text-sm">
              <div className="font-bold">Ensalada de papas criollas.</div>
              <div className="flex items-center gap-1 text-blue-400">
                <span className="material-symbols-outlined">
                  clock_loader_10
                </span>
                Prep: 10 min.
              </div>
              <div className="font-bold text-xl">$4.00</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
