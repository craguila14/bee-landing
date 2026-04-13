"use client";
import React, { useState, useEffect } from "react";
import HoneyButton from "../canvas/HoneyButton";
import MapsModal from "../canvas/MapsModal";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    
    if (modalOpen) {
      window.dispatchEvent(new CustomEvent("open-honey-map"));
    }

    return () => { document.body.style.overflow = ""; };
  }, [modalOpen]);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Galería", href: "#galeria" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cream/70 backdrop-blur-md py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-earth font-display text-2xl font-bold tracking-tight">
            Miel<span className="text-honey-dark">Pura</span>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-earth hover:text-honey-dark font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          <HoneyButton onClick={() => setModalOpen(true)} />
        </div>
      </nav>

      <MapsModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
      />
    </>
  );
};

export default Navbar;