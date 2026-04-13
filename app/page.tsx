
import Scene from "./components/canvas/Scene";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Gallery from "./components/sections/Gallery";
import Hero from "./components/sections/Hero";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Scene />
      <Hero /> 
      <About />
      <Gallery />
      <Contact />
    </div>
  );
}