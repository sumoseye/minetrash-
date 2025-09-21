import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars as DreiStars, } from "@react-three/drei";

function SpinMeRightRoundBabyRightRound() {
  const ref = useRef();

  useFrame((_, delta) => {
    ref.current.rotation.x += delta / 40;
    ref.current.rotation.y += delta / 20;
  });

  return (
    <DreiStars 
      ref={ref} 
      radius={100}
      depth={30}
      count={10000}
      factor={5}
      saturation={0.3}
      fade={true}
      speed={0}
    />
  );
}

function StarsScene() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: 'black' }}>
      <Canvas camera={{ position: [0, 0, 12] }}>
        <SpinMeRightRoundBabyRightRound />
        
      </Canvas>
    </div>
  );
}

export default StarsScene;




