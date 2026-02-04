import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Target = (props) => {
  const targetRef = useRef();

  useGSAP(() => {
    if (targetRef.current) {
      gsap.to(targetRef.current.position, {
        y: targetRef.current.position.y + 0.5,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
      });
    }
  });

  return (
    <group {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5}>
      {/* Base stand */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[0.5, 0.7, 0.2, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Stand pole */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 2, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Target rings */}
      <group position={[0, 1, 0]} rotation={[0, 0, Math.PI / 2]}>
        {/* Outer ring - red */}
        <mesh>
          <torusGeometry args={[0.6, 0.02, 16, 32]} />
          <meshStandardMaterial color="#ff0000" />
        </mesh>
        
        {/* Middle ring - white */}
        <mesh position={[0, 0, 0.01]}>
          <torusGeometry args={[0.4, 0.02, 16, 32]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Inner ring - red */}
        <mesh position={[0, 0, 0.02]}>
          <torusGeometry args={[0.2, 0.02, 16, 32]} />
          <meshStandardMaterial color="#ff0000" />
        </mesh>
        
        {/* Center circle - yellow */}
        <mesh position={[0, 0, 0.03]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#ffff00" />
        </mesh>
        
        {/* Target backing */}
        <mesh position={[0, 0, -0.05]}>
          <circleGeometry args={[0.65, 32]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
      </group>
    </group>
  );
};

export default Target;
