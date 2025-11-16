import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

interface PlanetProps {
  position: [number, number, number];
  size: number;
  color: string;
  speed: number;
  orbitRadius: number;
}

function Planet({ position, size, color, speed, orbitRadius }: PlanetProps) {
  const meshRef = useRef<any>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime() * speed;
      meshRef.current.position.x = Math.cos(t) * orbitRadius;
      meshRef.current.position.z = Math.sin(t) * orbitRadius;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function Sun() {
  const meshRef = useRef<any>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#FDB813"
          emissive="#FDB813"
          emissiveIntensity={2}
        />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={2} distance={50} />
      <pointLight position={[0, 0, 0]} intensity={1} distance={30} color="#FDB813" />
    </group>
  );
}

function OrbitRing({ radius }: { radius: number }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius]);
    }
    return pts;
  }, [radius]);

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          array={new Float32Array(points.flat())}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#444444" opacity={0.2} transparent />
    </line>
  );
}

interface SolarSystemWindowProps {
  onClickWindow: () => void;
}

export function SolarSystemWindow({ onClickWindow }: SolarSystemWindowProps) {
  const planets = [
    { position: [3, 0, 0] as [number, number, number], size: 0.3, color: "#8C7853", speed: 0.5, orbitRadius: 3 },
    { position: [4.5, 0, 0] as [number, number, number], size: 0.4, color: "#FFC649", speed: 0.4, orbitRadius: 4.5 },
    { position: [6, 0, 0] as [number, number, number], size: 0.45, color: "#4A90E2", speed: 0.3, orbitRadius: 6 },
    { position: [8, 0, 0] as [number, number, number], size: 0.35, color: "#E27B58", speed: 0.2, orbitRadius: 8 },
    { position: [10, 0, 0] as [number, number, number], size: 0.8, color: "#C88B5B", speed: 0.15, orbitRadius: 10 },
    { position: [13, 0, 0] as [number, number, number], size: 0.7, color: "#E8C468", speed: 0.1, orbitRadius: 13 },
    { position: [15, 0, 0] as [number, number, number], size: 0.5, color: "#4FC3F7", speed: 0.08, orbitRadius: 15 },
    { position: [17, 0, 0] as [number, number, number], size: 0.45, color: "#5C6BC0", speed: 0.05, orbitRadius: 17 },
  ];

  return (
    <div className="w-full h-full cursor-pointer" onClick={onClickWindow}>
      <Canvas camera={{ position: [0, 12, 20], fov: 60 }}>
        <color attach="background" args={["#000000"]} />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <ambientLight intensity={0.1} />
        
        <Sun />
        
        {planets.map((planet, index) => (
          <OrbitRing key={`orbit-${index}`} radius={planet.orbitRadius} />
        ))}
        
        {planets.map((planet, index) => (
          <Planet key={index} {...planet} />
        ))}
      </Canvas>
    </div>
  );
}
