"use client";
import { motion, AnimatePresence } from "framer-motion";

interface MapsModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeUrl?: string; 
}

export default function MapsModal({ isOpen, onClose, storeUrl }: MapsModalProps) {
  const defaultUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.0!2d-70.6!3d-33.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDI0JzAwLjAiUyA3MMKwMzYnMDAuMCJX!5e0!3m2!1ses!2scl!4v1620000000000";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-earth/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-honey-light rounded-3xl overflow-hidden shadow-2xl w-full max-w-lg z-10"
            onClick={(e) => e.stopPropagation()} 
          >
            <div className="flex items-center justify-between px-6 py-4 bg-honey-dark text-white">
              <div>
                <h3 className="font-display text-xl font-bold">Encuéntranos</h3>
                <p className="text-white/70 text-sm mt-0.5">Calle Las Abejas 123, Biobío</p>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white text-2xl transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <iframe
              src={storeUrl || defaultUrl}
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
           
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}