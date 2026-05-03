import { Environment, Sphere } from "@react-three/drei"
import { Gradient, LayerMaterial } from "lamina"
import * as THREE from "three"

const Background = () => {
  return (
    <>
    <Environment preset="sunset"/>
    <Sphere args={[100,32,32]} rotation-y={Math.PI/2}>
    <LayerMaterial lighting="physical" transmission={1} side={THREE.BackSide}>
        <Gradient colorA="#357ca1" colorB="white" axes="y" start={20} end={-100}/>
    </LayerMaterial>
    </Sphere>
    </>
  )
}

export default Background