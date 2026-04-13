
const Footer = () => {
  return (
    <footer className="bg-earth text-honey-light py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-honey-light/10 pb-12">
          <div className="space-y-4">
            <h3 className="font-display text-2xl">Miel Pura</h3>
            <p className="text-honey-light/70 max-w-xs">
              Llevando la esencia del bosque y el trabajo de nuestras abejas directamente a tu mesa.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-honey">Navegación</h4>
            <ul className="space-y-2 opacity-80">
              <li><a href="#inicio" className="hover:text-honey transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="hover:text-honey transition-colors">Nuestra Historia</a></li>
              <li><a href="#galeria" className="hover:text-honey transition-colors">El Panal</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-honey">Ubicación</h4>
            <p className="opacity-80 italic">Valle del Elqui, Chile</p>
            <p className="opacity-80">contacto@mielpura.cl</p>
          </div>
        </div>

        <div className="pt-8 text-center text-sm opacity-50">
          <p>© {new Date().getFullYear()} Constanza Aguila. Cosechado con amor y Next.js.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;