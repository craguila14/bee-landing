export default function About() {
  return (
    <section id="nosotros" className="min-h-screen flex items-center px-6 py-24 mr-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 h-[300px] md:h-[500px]"></div>

        <div className="order-1 md:order-2 space-y-6">
          <h2 className="text-5xl md:text-7xl font-display text-earth leading-tight">
            Tradición <br />
            <span className="text-honey-dark italic">en cada gota.</span>
          </h2>
          <p className="text-lg text-earth/80 leading-relaxed font-medium">
            En el corazón del Valle del Elqui, nuestras abejas recolectan el néctar de flores silvestres 
            para crear una miel única, pura y sin procesos industriales. Creemos en el respeto al ciclo 
            natural y en la preservación de la biodiversidad.
          </p>
          <div className="pt-4">
            <span className="inline-block border-b-2 border-honey-dark pb-1 text-earth font-bold tracking-widest uppercase text-sm">
              Nuestra Herencia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}