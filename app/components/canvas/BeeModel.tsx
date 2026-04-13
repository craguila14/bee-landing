"use client";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect, useLayoutEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BeeModel() {
  const { scene, animations } = useGLTF("/models/demon_bee2.glb");
  const modelRef = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, modelRef);

  useEffect(() => {
    if (actions) {
      const firstAction = Object.values(actions)[0];
      if (firstAction) firstAction.play();
    }
  }, [actions]);

  useLayoutEffect(() => {
    if (!modelRef.current) return;

    gsap.set(modelRef.current.position, { x: 5, y: -1.2, z: 0 });
    gsap.set(modelRef.current.rotation, { y: -Math.PI / 2 });

    gsap.to(modelRef.current.position, {
      x: 3, 
      duration: 1.5,
      ease: "power2.out",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "main", 
        start: "top top",
        end: "bottom bottom",
        scrub: 1, 
      },
    });

    tl
      // 1. Hacia "Sobre Nosotros" (Izquierda)
      .to(modelRef.current.position, { x: -2.2, y: -1.2, z: 1 }, "step1")
      .to(modelRef.current.rotation, { y: Math.PI / 2 }, "step1")

      // 2. Hacia "Galería" (Derecha)
      .to(modelRef.current.position, { x: 2.5, y: -1.2, z: 0 }, "step2")
      .to(modelRef.current.rotation, { y: -Math.PI / 2 }, "step2")

      // 3. Hacia "Contacto" (Izquierda)
      .to(modelRef.current.position, { x: -2, y: -1.2, z: 0 }, "step3")
      .to(modelRef.current.rotation, { y: Math.PI / 2 }, "step3");

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Flotación constante (Idle)
  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.002;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={1.2}/>;
}