import { PerspectiveCamera, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import Background from "./Background";
import { Airplane } from "./Airplane";
import { Clouds } from "./Cloud";
import * as THREE from "three";

const Scene = () => {
  
  // Generate random clouds once
  const clouds = useMemo(
    () =>
      Array.from({ length: 20 }, () => ({
        position: [
          (Math.random() - 0.5) * 40, // x: -20 to 20
          (Math.random() - 0.5) * 40, // y: -20 to 20
          -Math.random() * 150, // z: 0 to 100
        ],
        scale: 0.2 + Math.random() * 0.8, // scale: 0.2 to 1
        opacity: 0.3 + Math.random() * 0.5, // opacity: 0.3 to 0.8
      })),
    [],
  );

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, -10),
        new THREE.Vector3(0, 0, -20),
        new THREE.Vector3(-2, 0, -30),
        new THREE.Vector3(-3, 0, -40),
        new THREE.Vector3(0, 0, -50),
        new THREE.Vector3(5, 0, -60),
        new THREE.Vector3(7, 0, -70),
        new THREE.Vector3(5, 0, -80),
        new THREE.Vector3(0, 0, -90),
        new THREE.Vector3(0, 0, -100),
      ],
      false,
      "catmullrom",
      0.5,
    );
  }, []);



  const shape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.5);
    shape.lineTo(0, 0.2);
    return shape;
  }, []);

  const cameraGroup = useRef();
  const scroll = useScroll();
  const airplane = useRef();

  // Create reusable objects for useFrame to avoid garbage collection stutters
  const targetQuaternion = useMemo(() => new THREE.Quaternion(), []);
  const targetEuler = useMemo(() => new THREE.Euler(), []);
  const curPointVec = useMemo(() => new THREE.Vector3(), []);
  const aheadPointVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    // 1. Get continuous curve position — write into cached vectors (zero allocation)
    const scrollOffset = Math.max(0, Math.min(1, scroll.offset));
    curve.getPoint(scrollOffset, curPointVec);

    // 2. Look slightly ahead to calculate displacement/rotation
    const lookAheadOffset = Math.min(1, scrollOffset + 0.01);
    curve.getPoint(lookAheadOffset, aheadPointVec);

    const xDisplacement = (aheadPointVec.x - curPointVec.x) * 80;

    const angleRotation =
      (xDisplacement > 0 ? 1 : -1) *
      Math.min(Math.abs(xDisplacement), Math.PI / 3);

    // 3. Update rotation reusing existing objects
    targetEuler.set(
      airplane.current.rotation.x,
      airplane.current.rotation.y,
      angleRotation
    );
    targetQuaternion.setFromEuler(targetEuler);

    airplane.current.quaternion.slerp(targetQuaternion, delta * 2);

    // 4. Direct copy — ScrollControls already smooths scroll.offset via damping
    //    Using lerp here caused double-smoothing and the forward/backward bounce
    cameraGroup.current.position.copy(curPointVec);
  });

  return (
    <>
      <group ref={cameraGroup}>
        <Background />
        <PerspectiveCamera position={[0, 0, 5]} fov={50} makeDefault />
        <group ref={airplane}>
          <Airplane rotation-y={Math.PI / 2} scale={0.5} position-y={0.1} />
        </group>
      </group>

      <group position-y={-2}>
        <mesh>
          <extrudeGeometry
            args={[
              shape,
              {
                steps: 50,
                bevelEnabled: false,
                extrudePath: curve,
              },
            ]}
          />
          <meshStandardMaterial color="white" opacity={0.3} transparent />
        </mesh>
      </group>

      <Clouds clouds={clouds} />
    </>
  );
};

export default Scene;
