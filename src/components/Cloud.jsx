import { useGLTF } from '@react-three/drei'
import { useEffect, useRef, useMemo } from 'react'
import * as THREE from 'three'

export function Clouds({ clouds }) {
  const { nodes, materials } = useGLTF('/models/cloud/model.glb')
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useEffect(() => {
    clouds.forEach((cloud, i) => {
      dummy.position.set(cloud.position[0], cloud.position[1], cloud.position[2])
      const s = cloud.scale
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [clouds, dummy])

  const material = useMemo(() => {
    const mat = materials['lambert2SG.001'].clone()
    mat.transparent = true
    mat.opacity = 0.5
    return mat
  }, [materials])

  return (
    <instancedMesh
      ref={meshRef}
      args={[nodes.Node.geometry, material, clouds.length]}
      frustumCulled={false}
    />
  )
}

useGLTF.preload('/models/cloud/model.glb')
