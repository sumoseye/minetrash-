import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { PointerLockControls, Stars } from '@react-three/drei'

function RotatingStars() {
  const ref = useRef();

  useFrame((_, delta) => {
    ref.current.rotation.x += delta / 40;
    ref.current.rotation.y += delta / 20;
  });

  return (
    <Stars 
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

function Player() {
  const { camera } = useThree()
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const moveForward = useRef(false)
  const moveBackward = useRef(false)
  const moveLeft = useRef(false)
  const moveRight = useRef(false)
  const isJumping = useRef(false)
  const playerHeight = 2

  useEffect(() => {
    camera.position.set(0, playerHeight, 0)
  }, [camera])

  useEffect(() => {
    const onKeyDown = (e) => {
      switch (e.code) {
        case 'KeyW': moveForward.current = true; break
        case 'KeyA': moveLeft.current = true; break
        case 'KeyS': moveBackward.current = true; break
        case 'KeyD': moveRight.current = true; break
        case 'Space': 
          if (camera.position.y <= playerHeight + 0.01) {
            velocity.current.y = 5
            isJumping.current = true
          }
          break
      }
    }

    const onKeyUp = (e) => {
      switch (e.code) {
        case 'KeyW': moveForward.current = false; break
        case 'KeyA': moveLeft.current = false; break
        case 'KeyS': moveBackward.current = false; break
        case 'KeyD': moveRight.current = false; break
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  useFrame((_, delta) => {
    const speed = 5.0 * delta
    
    velocity.current.y -= 15.0 * delta
    
    direction.current.z = Number(moveForward.current) - Number(moveBackward.current)
    direction.current.x = Number(moveRight.current) - Number(moveLeft.current)
    direction.current.normalize()
    
    if (moveForward.current || moveBackward.current) {
      camera.translateZ(-direction.current.z * speed)
    }
    if (moveLeft.current || moveRight.current) {
      camera.translateX(direction.current.x * speed)
    }
    
    camera.position.y += velocity.current.y * delta

    if (camera.position.y <= playerHeight) {
      velocity.current.y = 0
      camera.position.y = playerHeight
      isJumping.current = false
    }
  })

  return <PointerLockControls />
}

function Terrain() {
  const texture = useMemo(() => {
    // Load the grass texture from images folder
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load('public/images/ghas.jpg');
    
    // Set texture to repeat
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(60, 60);
    
    return texture;
  }, []);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}

function Scene() {
  return (
    <Canvas style={{ background: 'black' }}>
      <Player />
      <Terrain />
      <RotatingStars />
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
    </Canvas>
  )
}

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Scene />
    </div>
  )
}

export default App