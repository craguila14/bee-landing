export default function Gallery() {
  const images = [
    "https://www.nationalgeographic.com.es/medio/2020/11/18/abeja-en-un-panal_144b397e.jpg",
    "https://www.portalagrochile.cl/wp-content/uploads/2021/05/Abejas-3.jpg",
    "https://www.clarin.com/2016/04/14/ByXgGZ54g_1200x0.jpg",
    "https://www.colmenaresplarre.cl/wp-content/uploads/2018/08/galeria-miel-colmenares-plarre-9.jpg",
    "https://www.colmenaresplarre.cl/wp-content/uploads/2018/08/galeria-miel-colmenares-plarre-11.jpg",
    "https://images.unsplash.com/photo-1558449028-b53a39d100fc",
  ];

  const W = 150;
  const H = 173;
  const overlapX = W * 0.25; 
  const offsetY = H / 2;     
  const borderWeight = "3px";

  const HexCell = ({ src, col, row, isText = false, text = "" }: any) => {
    const isOddCol = col % 2 !== 0;
    const left = col * (W - overlapX);
    const top = (isOddCol ? offsetY : 0) + (row * H);

    return (
      <div
        className="absolute transition-all duration-300 hover:z-20"
        style={{
          width: W,
          height: H,
          left: left,
          top: top,
          filter: "drop-shadow(0px 0px 1px rgba(62, 39, 35, 0.4))",
        }}
      >
        <div 
          className="group relative w-full h-full bg-honey-dark clip-hexagon transition-transform duration-500 hover:scale-105"
          style={{ padding: borderWeight }}
        >
          <div className="w-full h-full bg-honey-light clip-hexagon overflow-hidden flex items-center justify-center">
            {isText ? (
              <div className="flex flex-col items-center justify-center h-full w-full bg-earth p-4">
                <span className="text-forest font-bold text-[10px] uppercase text-center leading-tight">
                  {text}
                </span>
              </div>
            ) : (
              <img
                src={src}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Panal"
              />
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="galeria" className="min-h-screen py-24 px-6 md:px-20 overflow-hidden ml-60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="flex flex-col space-y-12">
          <div className="space-y-2">
            <h2 className="text-5xl md:text-6xl font-display text-earth">
              Nuestra <span className="text-honey-dark italic font-normal">Cosecha</span>
            </h2>
            <div className="w-24 h-1 bg-honey-dark/30 rounded-full" />
          </div>

          <div 
            className="relative ml-4" 
            style={{ 
              width: W * 4 - (overlapX * 3), 
              height: H * 2.5 
            }}
          >
            {/* Columna 0 */}
            <HexCell src={images[0]} col={0} row={0} />
            <HexCell src={images[1]} col={0} row={1} />

            {/* Columna 1 */}
            <HexCell src={images[2]} col={1} row={0} />
            <HexCell src={images[3]} col={1} row={1} />

            {/* Columna 2 */}
            <HexCell src={images[4]} col={2} row={0} />
            <HexCell isText text="Artesanal" col={2} row={1} />

            {/* Columna 3 */}
            <HexCell src={images[5]} col={3} row={0} />
            <HexCell isText text="Pura Miel" col={3} row={1} />
          </div>
        </div>

        <div className="hidden lg:block h-[600px] pointer-events-none" />
      </div>
    </section>
  );
}