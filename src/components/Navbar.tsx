"use client";
import { useState } from "react";

const links = ["Services", "About", "Clients", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-black/90 backdrop-blur border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-bold tracking-tight">
          <span className="text-red-600">IRONCLAD</span> SECURITY
        </a>
        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          {links.map((l) => (
            <a key={l} href="#" className="hover:text-red-500 transition">{l}</a>
          ))}
        </div>
        <a href="#" className="hidden md:inline-block bg-red-600 text-white text-sm font-semibold px-5 py-2 rounded hover:bg-red-700 transition">Get Protected</a>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3 text-gray-300">
          {links.map((l) => (
            <a key={l} href="#" className="block hover:text-red-500">{l}</a>
          ))}
          <a href="#" className="block bg-red-600 text-white text-center py-2 rounded font-semibold">Get Protected</a>
        </div>
      )}
    </nav>
  );
}
