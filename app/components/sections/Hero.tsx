export default function Hero() {
  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 text-center px-6">
        <h1 className="flex flex-col">
          <span className="font-body text-honey-dark uppercase tracking-[0.3em] text-sm md:text-base mb-4 animate-fade-in">
            Pura • Artesanal • Orgánica
          </span>
          <span className="font-display text-7xl md:text-[10rem] text-earth leading-[0.8] transition-all">
            Golden <br /> 
            <span className="italic ml-12 md:ml-24">Nature</span>
          </span>
        </h1>
        
        <p className="mt-12 text-earth/70 max-w-md mx-auto font-medium text-lg">
          Descubre el elixir dorado recolectado por abejas libres en los paisajes más puros de nuestra tierra.
        </p>

      
      </div>

      
      <div className="absolute inset-0 z-0 pointer-events-none">
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-honey/20 blur-[120px] rounded-full z-0"></div>
    </section>
  );
}