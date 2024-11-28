import { OrbitControls } from "@react-three/drei";
import React, { useEffect, useRef } from 'react'
import { useGLTF, useAnimations, useVideoTexture } from '@react-three/drei'
import { useThree } from "@react-three/fiber";
import * as THREE from "three"
import { motion } from "framer-motion-3d"

import { BlendFunction, Resizer, KernelSize } from 'postprocessing'
import { Selection, Select, EffectComposer, Outline } from '@react-three/postprocessing'
import { color } from "framer-motion";

export function Skills(props) {
  const { nodes, materials } = useGLTF('/models/brain/brain.gltf')
  const { section, clickStates } = props

  const brainColor = "#e3b89d"
  // Add a ref to hold the meshes so they can be targeted for outlining
  const meshRef = useRef()
  const view1Ref = useRef()

  useEffect(() => {
    if (view1Ref.current) {
      const {camera} = useThree()
    }
  }, [section])
  return (
    <motion.group
      {...props}
      dispose={null}
      scale={[0, 0, 0]}
      position={[1, 1, 0]}
      animate={{
        scale: section === 1 ? 1.5 : 0,
      }}
      transition={{
        duration: section === 1? 2: 0.1,
        ease: "easeInOut",
      }}
    >
      <mesh geometry={nodes.uploads_files_3182084_Brain_Model.geometry} material={materials['Material.011']} position={[-0.027, 0.347, -0.192]} />
      <mesh geometry={nodes.python.geometry} material={clickStates.findIndex(item => item) === 0? materials['Material.002']: new THREE.MeshStandardMaterial({color:brainColor})} position={[0.224, 0.647, -0.382]} />
      <mesh geometry={nodes.javascript.geometry} material={clickStates.findIndex(item => item) === 1? materials['Material.003']: new THREE.MeshStandardMaterial({color:brainColor})} position={[0.216, 0.657, 0.058]} />
      <mesh geometry={nodes.research.geometry} material={clickStates.findIndex(item => item) === 2? materials['Material.004']: new THREE.MeshStandardMaterial({color:brainColor})} position={[0.164, 0.664, 0.21]} />
      <mesh geometry={nodes.architecturalDesign.geometry} material={clickStates.findIndex(item => item) === 3? materials['Material.005']: new THREE.MeshStandardMaterial({color:brainColor})} position={[-0.153, 0.707, 0.436]} />
      <mesh geometry={nodes.Architectural_drafting.geometry} material={clickStates.findIndex(item => item) === 3? materials['Material.008']: new THREE.MeshStandardMaterial({color:brainColor})} position={[-0.155, 0.936, 0.078]} />
      <mesh geometry={nodes.architectural_softwares.geometry} material={clickStates.findIndex(item => item) === 4? materials['Material.007']: new THREE.MeshStandardMaterial({color:brainColor})} position={[-0.242, 0.921, -0.288]} />
      <mesh geometry={nodes['3d_modelling_softwares'].geometry}material={clickStates.findIndex(item => item) === 5? materials['Material.006']: new THREE.MeshStandardMaterial({color:brainColor})} position={[-0.229, 0.555, -0.133]} />
      <mesh geometry={nodes.html.geometry} material={clickStates.findIndex(item => item) === 1? materials['Material.009']: new THREE.MeshStandardMaterial({color:brainColor})} position={[0.062, 0.713, -0.158]} />
      <mesh geometry={nodes.css.geometry} material={clickStates.findIndex(item => item) === 1? materials['Material.010']: new THREE.MeshStandardMaterial({color:brainColor})} position={[0.11, 1.07, -0.113]} />
      <mesh geometry={nodes.CorePythonText.geometry} material={materials['Material.040']} position={[0.115, 0.513, -0.666]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]} />
      <mesh geometry={nodes.GHPythonText.geometry} material={materials['Material.040']} position={[0.126, 0.693, -0.638]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]}/>
      <mesh geometry={nodes.NumpyText.geometry} material={materials['Material.040']} position={[0.305, 0.693, -0.573]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]}/>
      <mesh geometry={nodes.MatplotlibText.geometry} material={materials['Material.040']} position={[0.426, 0.511, -0.481]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]}/>
      <mesh geometry={nodes.SeabornText.geometry} material={materials['Material.040']} position={[0.333, 0.377, -0.492]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]}/>
      <mesh geometry={nodes.PandasText.geometry} material={materials['Material.040']} position={[0.521, 0.559, -0.355]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]}/>
      <mesh geometry={nodes.PytorchText.geometry} material={materials['Material.040']} position={[0.501, 0.762, -0.396]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]}/>
      <mesh geometry={nodes.PytorchGeometricText.geometry} material={materials['Material.040']} position={[0.233, 0.985, -0.342]} scale={ clickStates.findIndex(item => item) === 0?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.ShapelyText.geometry} material={materials['Material.040']} position={[0.086, 0.916, -0.514]} scale={ clickStates.findIndex(item => item) === 0?[1.4,1.4,1.4]: [0,0,0]}/>
      <mesh geometry={nodes.CoreJavascriptText.geometry} material={materials['Material.040']} position={[0.56, 0.484, -0.051]} scale={ clickStates.findIndex(item => item) === 1?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.ReactText.geometry} material={materials['Material.040']} position={[0.49, 0.496, 0.23]} scale={ clickStates.findIndex(item => item) === 1?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.ThreejsText.geometry} material={materials['Material.040']} position={[0.458, 0.857, 0.064]} scale={ clickStates.findIndex(item => item) === 1?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.Verge3dText.geometry} material={materials['Material.040']} position={[0.274, 1.058, 0.114]} scale={ clickStates.findIndex(item => item) === 1?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.DeepLearningText.geometry} material={materials['Material.040']} position={[0.371, 0.852, 0.407]} scale={ clickStates.findIndex(item => item) === 2?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.MachineLearningText.geometry} material={materials['Material.040']} position={[0.393, 0.607, 0.425]} scale={ clickStates.findIndex(item => item) === 2?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.GraphDeepLearningText.geometry} material={materials['Material.040']} position={[0.223, 0.77, 0.638]} scale={ clickStates.findIndex(item => item) === 2?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.GansText.geometry} material={materials['Material.040']} position={[0.149, 0.929, 0.524]} scale={ clickStates.findIndex(item => item) === 2?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.VAEText.geometry} material={materials['Material.040']} position={[0.086, 1.056, 0.352]} scale={ clickStates.findIndex(item => item) === 2?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.AECText.geometry} material={materials['Material.040']} position={[0.162, 0.52, 0.599]} scale={ clickStates.findIndex(item => item) === 2?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.ArchitecturalDesignText.geometry} material={materials['Material.040']} position={[-0.26, 0.772, 0.605]}scale={ clickStates.findIndex(item => item) === 3?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.DraftingText.geometry} material={materials['Material.040']} position={[-0.389, 1.028, 0.199]} scale={ clickStates.findIndex(item => item) === 3?[1.3,1.3,1.3]: [0,0,0]}/>
      <mesh geometry={nodes.RevitText.geometry} material={materials['Material.040']} position={[-0.197, 1.046, -0.321]} scale={ clickStates.findIndex(item => item) === 4?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.archiCADText.geometry} material={materials['Material.040']} position={[-0.396, 0.938, -0.341]} scale={ clickStates.findIndex(item => item) === 4?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.AutoCADText.geometry} material={materials['Material.040']} position={[-0.537, 0.86, -0.116]} scale={ clickStates.findIndex(item => item) === 4?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.RhinoText.geometry} material={materials['Material.040']} position={[-0.4, 0.69, -0.512]} scale={ clickStates.findIndex(item => item) === 5?[1,1,1]: [0,0,0]}/>
      <mesh geometry={nodes.BlenderText.geometry} material={materials['Material.040']} position={[-0.537, 0.556, -0.008]} scale={ clickStates.findIndex(item => item) === 5?[1.2,1.2,1.2]: [0,0,0]}/>
      <mesh geometry={nodes['3dsMaxText'].geometry} material={materials['Material.040']} position={[-0.502, 0.46, -0.376]} scale={ clickStates.findIndex(item => item) === 5?[1.2,1.2,1.2]: [0,0,0]}/>
      <mesh geometry={nodes.HTMLText.geometry} material={materials['Material.040']} position={[0.4, 1.135, -0.095]} rotation={[0, -0.664, 0]} scale={ clickStates.findIndex(item => item) === 1?[0.8,0.8,0.8]: [0,0,0]}/>
      <mesh geometry={nodes.CSSText.geometry} material={materials['Material.040']} position={[0.2, 1.09, -0.25]} rotation={[0, -0.324, 0]} scale={ clickStates.findIndex(item => item) === 1?[0.7,0.7,0.7]: [0,0,0]}/>
      <mesh geometry={nodes.PythonText.geometry} material={materials['Material.040']} position={[0.352, 0.819, -0.55]} scale={[0,0,0]}/>
      <mesh geometry={nodes.WebText.geometry} material={materials['Material.040']} position={[0.545, 0.799, 0.032]} scale={[0,0,0]}/>
      <mesh geometry={nodes.ResearchText.geometry} material={materials['Material.040']} position={[0.301, 0.798, 0.553]} scale={[0,0,0]}/>
      <mesh geometry={nodes.ArchitecturalDesignMainText.geometry} material={materials['Material.040']} position={[-0.268, 0.936, 0.556]} scale={[0,0,0]}/>
      <mesh geometry={nodes.ArchitecturalSoftwareText.geometry} material={materials['Material.040']} position={[-0.489, 0.978, -0.349]} scale={[0,0,0]}/>
      <mesh geometry={nodes['3dModellingText'].geometry} material={materials['Material.040']} position={[-0.494, 0.605, -0.338]} scale={[0,0,0]}/>
      <mesh geometry={nodes.brainTarget.geometry} material={nodes.brainTarget.material} position={[0.001, 0.82, -0.056]} scale={0.05}/>
    </motion.group>
  )
}

useGLTF.preload('/models/brain/brain.gltf')
