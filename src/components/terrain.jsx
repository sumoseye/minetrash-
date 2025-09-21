import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { SimplexNoise } from 'three/examples/jsm/math/SimplexNoise';

// Terrain generation component with individual blocks
const Terrain = () => {
  const groupRef = useRef();
  
  // Generate terrain with individual blocks
  const blocks = useMemo(() => {
    const size = 20; // Grid size (number of blocks)
    const blockSize = 1; // Size of each block
    const heightScale = 2; // Height scale
    const simplex = new SimplexNoise();
    const blocks = [];
    
    // Create individual blocks
    for (let x = 0; x < size; x++) {
      for (let z = 0; z < size; z++) {
        // Calculate position
        const posX = x * blockSize - (size * blockSize) / 2;
        const posZ = z * blockSize - (size * blockSize) / 2;
        
        // Generate height using simplex noise
        let height = simplex.noise(x * 0.1, z * 0.1) * 0.7;
        height += simplex.noise(x * 0.2, z * 0.2) * 0.3;
        const posY = height * heightScale;
        
        // Create block geometry
        const geometry = new THREE.BoxGeometry(blockSize, blockSize, blockSize);
        
        // Position the geometry
        geometry.translate(posX, posY, posZ);
        
        // Create green material
        const material = new THREE.MeshStandardMaterial({ 
          color: "#33cc33", 
          roughness: 0.8,
          metalness: 0.2
        });
        
        blocks.push(
          <mesh 
            key={`${x}-${z}`} 
            geometry={geometry} 
            material={material}
            userData={{ 
              position: { x: posX, y: posY, z: posZ },
              gridPosition: { x, z },
              height: posY
            }}
          />
        );
      }
    }
    
    return blocks;
  }, []);

  return (
    <group ref={groupRef}>
      {blocks}
    </group>
  );
};

export default Terrain;