import Link from "next/link";
import Image from "next/image";

const rooms = [
  {
    id: "standard",
    name: "Standardrom",
    description: "Koselig rom med dobbeltseng, bad og utsikt over hagen.",
    price: 990,
    image: "https://bremangerland.no/wp-content/uploads/2021/05/Reidarbua_0523-15-1024x683.jpg",
  },
  {
    id: "deluxe",
    name: "Deluxerom",
    description: "Romsleg rom med kingsize-seng, badekar og balkong.",
    price: 1490,
    image: "https://bremangerland.no/wp-content/uploads/2024/05/DSC01531-scaled.jpg",
  },
  {
    id: "suite",
    name: "Suite",
    description: "Luksuriøs suite med stue, jacuzzi og panoramautsikt.",
    price: 2490,
    image: "https://bremangerland.no/wp-content/uploads/2024/05/DSC01880-scaled.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <div className="relative h-72 w-full">
        <Image
          src="https://bremangerland.no/wp-content/uploads/2024/05/DSC00305-scaled.jpg"
          alt="Reidarbua ved fjorden"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl font-bold mb-2">Reidarbua</h1>
          <p className="text-lg opacity-90">Unike naustpods ved fjorden i Bremanger</p>
        </div>
      </div>

      {/* Rooms */}
      <div className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          Vel ditt rom
        </h2>

        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col"
            >
              <div className="relative h-48">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex flex-col gap-2 flex-1">
                <h3 className="text-lg font-semibold text-gray-900">
                  {room.name}
                </h3>
                <p className="text-gray-500 text-sm flex-1">{room.description}</p>
                <p className="text-2xl font-bold text-blue-700 mt-2">
                  {room.price} kr
                  <span className="text-sm font-normal text-gray-400"> /natt</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/book"
            className="inline-block px-10 py-4 bg-blue-700 text-white rounded-xl text-lg font-semibold hover:bg-blue-800 transition-colors shadow"
          >
            Book no
          </Link>
        </div>
      </div>
    </main>
  );
}
