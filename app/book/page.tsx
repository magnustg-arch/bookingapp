"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { nb } from "date-fns/locale";
import { supabase } from "@/lib/supabase";
import "react-day-picker/style.css";

const rooms = [
  { id: "standard", name: "Standardrom — 990 kr/natt" },
  { id: "deluxe", name: "Deluxerom — 1 490 kr/natt" },
  { id: "suite", name: "Suite — 2 490 kr/natt" },
];

function DateField({
  label,
  value,
  onChange,
  disabledBefore,
}: {
  label: string;
  value: Date | undefined;
  onChange: (d: Date | undefined) => void;
  disabledBefore?: Date;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {value ? format(value, "d. MMMM yyyy", { locale: nb }) : "Vel dato..."}
      </button>
      {open && (
        <div className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg">
          <DayPicker
            mode="single"
            selected={value}
            onSelect={(d) => {
              onChange(d);
              setOpen(false);
            }}
            locale={nb}
            disabled={disabledBefore ? { before: disabledBefore } : undefined}
            today={new Date()}
          />
        </div>
      )}
    </div>
  );
}

export default function BookPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [room, setRoom] = useState("standard");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setError("Vel både innsjekk- og utsjekk-dato.");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Utsjekk-dato må vere etter innsjekk-dato.");
      return;
    }
    setLoading(true);
    setError("");

    const { error } = await supabase.from("bookings").insert([
      {
        name,
        email,
        check_in: format(checkIn, "yyyy-MM-dd"),
        check_out: format(checkOut, "yyyy-MM-dd"),
        room,
      },
    ]);

    if (error) {
      setError("Noko gjekk gale. Prøv igjen.");
      setLoading(false);
      return;
    }

    router.push(`/stadfesting?namn=${encodeURIComponent(name)}`);
  }

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Book rom</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Namn
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              E-post
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DateField
              label="Dato inn"
              value={checkIn}
              onChange={(d) => {
                setCheckIn(d);
                if (checkOut && d && checkOut <= d) setCheckOut(undefined);
              }}
              disabledBefore={new Date()}
            />
            <DateField
              label="Dato ut"
              value={checkOut}
              onChange={setCheckOut}
              disabledBefore={checkIn ?? new Date()}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rom
            </label>
            <select
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="w-full border-2 border-gray-400 rounded-lg px-3 py-2 bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 shadow"
          >
            {loading ? "Sender..." : "Send booking"}
          </button>
        </form>
      </div>
    </main>
  );
}
