"use client";

export default function HoneyButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden bg-honey-dark text-white px-5 py-2 rounded-full font-medium shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
    >
      <span className="relative z-10">Probar Miel</span>
      <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-30deg] group-hover:animate-shine" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.3)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </button>
  );
}