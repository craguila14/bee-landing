export default function Contact() {
  return (
    <section id="contacto" className="min-h-screen flex items-center px-6 py-24 overflow-hidden max-w-7xl">
      <div className=" mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        
        <div className="hidden lg:block h-[600px] pointer-events-none">
        </div>

        <div className="flex justify-end">
          <div className="bg-white/40 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl shadow-earth/5 w-full max-w-2xl border border-white/50">
            <h2 className="text-4xl font-display text-earth mb-8 text-center">Escríbenos</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-sm font-bold text-earth/60 mb-2 ml-1">Nombre</label>
                  <input 
                    type="text" 
                    className="bg-transparent border-b-2 border-earth/20 focus:border-honey-dark outline-none py-2 transition-colors" 
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm font-bold text-earth/60 mb-2 ml-1">Email</label>
                  <input 
                    type="email" 
                    className="bg-transparent border-b-2 border-earth/20 focus:border-honey-dark outline-none py-2 transition-colors" 
                  />
                </div>
              </div>
              
              <div className="flex flex-col">
                <label className="text-sm font-bold text-earth/60 mb-2 ml-1">Mensaje</label>
                <textarea 
                  rows={4} 
                  className="bg-transparent border-b-2 border-earth/20 focus:border-honey-dark outline-none py-2 transition-colors resize-none"
                />
              </div>
              
              <button className="w-full bg-earth text-honey-light py-4 rounded-xl font-bold hover:bg-honey-dark transition-all transform hover:-translate-y-1 shadow-lg active:scale-95">
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}