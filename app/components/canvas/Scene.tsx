"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import BeeModel from "./BeeModel";
import { Environment, ContactShadows } from "@react-three/drei";

export default function Scene() {
  return (
    <div className="fixed inset-0 z-20 pointer-events-none">
      <Canvas
        style={{ pointerEvents: "none" }} 
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
    gl.outputColorSpace = "srgb";
  }}
      >
        <ambientLight intensity={2.5} />
        <spotLight position={[5, 5, 5]} angle={0.15} penumbra={1} intensity={3} />
        <pointLight position={[-10, -10, -10]} intensity={1} />
        
        <Environment preset="forest" />

        <Suspense fallback={null}>
          <BeeModel />
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={4.5} 
          />
        </Suspense>
      </Canvas>
    </div>
  );
}