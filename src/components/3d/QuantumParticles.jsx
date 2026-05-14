import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

export default function QuantumParticles() {
  const ref = useRef();

  // Compute once — regenerating every render causes NaN flicker + performance hit
  const sphere = useMemo(() => {
    const arr = random.inSphere(new Float32Array(15000), { radius: 1.5 });
    // Sanitize any NaN that inSphere can produce at the boundary
    for (let i = 0; i < arr.length; i++) {
      if (!isFinite(arr[i])) arr[i] = 0;
    }
    return arr;
  }, []);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00F0FF"
          size={0.005}
          sizeAttenuation
          depthWrite={false}
          blending={2}
        />
      </Points>
    </group>
  );
}
