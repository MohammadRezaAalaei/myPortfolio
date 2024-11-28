import { OrbitControls } from "@react-three/drei";
import {useFrame, useThree} from "@react-three/fiber"
import { Model1 } from "./3dmodel1";
import { useEffect, useRef } from "react";
import {Skills} from "./Skills"
import {motion} from "framer-motion-3d"
import {useMotionValue, animate} from "framer-motion"
import * as THREE from "three"
import { framerMotionConfig } from "../FramerMotionConfig";
import { Scroll, ScrollControls } from "@react-three/drei";
import { MyProjects } from "./MyProjects";
export const Experience = (props) => {
  const {section, menuOpened, clickStates, setClickStates, projectsState, setProjectsState, setVideoPosition, setScreenWidth, projectsLength} = props

  const {viewport} = useThree()
  const max768 = window.innerWidth <= 768
  const max1024 = window.innerWidth <= 1024
  const max1440 = window.innerWidth <= 1440
  const max4K = window.innerWidth <= 2560
  const min4K = window.innerWidth > 2560
  const constant = 0.7
  const responsiveRatio = Math.min(1, Math.max(0.3, (viewport.width / 9) ** constant))
  const brainRatio =  Math.min(0.9, Math.max(0.3, (viewport.width / 9) **0.4))
  const projectsRatio =  Math.min(1, Math.max(0.3, (viewport.width / 9) ** 0.6))

  const cameraPositionX = useMotionValue()
  const cameraPositionY = useMotionValue()
  const cameraPositionZ = useMotionValue()
  const cameraLookAtX = useMotionValue()
  const cameraLookAtY = useMotionValue()
  const cameraLookAtZ = useMotionValue()

  const animateCamera = (config) => {
      animate(cameraPositionX, config.camera[0], {...config.framerMotionConfig, stiffness: config.stiffness? config.stiffness: 400})
      animate(cameraPositionY, config.camera[1], {...config.framerMotionConfig, stiffness: config.stiffness? config.stiffness: 400})
      animate(cameraPositionZ, config.camera[2], {...config.framerMotionConfig, stiffness: config.stiffness? config.stiffness: 400})
      animate(cameraLookAtX, config.target[0], {...config.framerMotionConfig, stiffness: config.stiffness? config.stiffness: 400})
      animate(cameraLookAtY, config.target[1], {...config.framerMotionConfig, stiffness: config.stiffness? config.stiffness: 400})
      animate(cameraLookAtZ, config.target[2], {...config.framerMotionConfig, stiffness: config.stiffness? config.stiffness: 400})
  }
  useEffect(() => {
    if (section === 0) {
      
      let openedConfig = {camera:[10, 3, -5], target: [viewport.width<viewport.height? 2.5: 0.43, 1.44, -1], framerMotionConfig}
      let closedConfig = {camera:[5, 3, -9], target: [2, 1.44, 0.414], framerMotionConfig}

      menuOpened? animateCamera(openedConfig): animateCamera(closedConfig)

    }
    }, [menuOpened])
  

  useEffect(() => {
    if (section === 0) {
      setClickStates(Array(6).fill(false))
      let cameraConfig = {camera: [5, 3,-9], target: [2, 1.44, 0.414], framerMotionConfig}
      animateCamera(cameraConfig)
    }
    else if (section === 1) {
      let cameraConfig = {camera: [9.862, 4.481, -0.668], target: [0.001, 0.82, -0.056], framerMotionConfig, stiffness: 200}
      animateCamera(cameraConfig)
    }
    else if (section === 2) {
      let cameraConfig = {camera: [0, 2.7,-8], target: [0, 1.5, 4.2], framerMotionConfig, stiffness: 100,}
      animateCamera(cameraConfig)
    }
    if (section !== 1) {
      setClickStates(Array(6).fill(false))
    }
    if (section!==2) {
      setProjectsState(Array(projectsLength).fill(false))
    }
    console.log(section)
  }, [section])

  useEffect(() => {
    const trueIndex = clickStates.findIndex(x => x === true)
    if (trueIndex === 0 ) {
      let cameraConfig = {camera:[5.613, 3, -7.121], target: [0.001, 0.82, 1.056], framerMotionConfig}
      animateCamera(cameraConfig)
    } 
    else if (trueIndex === 1 ) {
      let cameraConfig = {camera:[8.779, 3.968, 0.314], target: [0.001, 0.82, -0.056], framerMotionConfig}
      animateCamera(cameraConfig)
    } 
    else if (trueIndex === 2 ) {
      let cameraConfig = {camera:[4.679, 3.769, 5.303], target: [0.001, 0.5, -1.056], framerMotionConfig}
      animateCamera(cameraConfig)
    } 
    else if (trueIndex === 3 ) {
      let cameraConfig = {camera:[-3.658, 4.022, 5.028], target: [0.001, 1.7, 1.056], framerMotionConfig}
      animateCamera(cameraConfig)
    } 
    else if (trueIndex === 4 ) {
      let cameraConfig = {camera:[-4.557, 5.585, -3.323], target: [0.001, 1.52, -0.5], framerMotionConfig}
      animateCamera(cameraConfig)
    } 
    else if (trueIndex === 5 ) {
      let cameraConfig = {camera:[-6.763, 2.339, -5.066], target: [0.001, 1.3, -0.5], framerMotionConfig}
      animateCamera(cameraConfig)
    } 
  }, [clickStates])

  

  useFrame((state) => {
    state.camera.position.x = cameraPositionX.get()
    state.camera.position.y = cameraPositionY.get()
    state.camera.position.z = cameraPositionZ.get()
    state.camera.lookAt(new THREE.Vector3(cameraLookAtX.get(), cameraLookAtY.get(), cameraLookAtZ.get()))
  })
  return (
    <>
      <ambientLight intensity={section===2? 0.1: 1} />
      <pointLight position={[1, 3, -1]} intensity={section===2? 10:10} color={section === 2? "#788fff": "white"} />
        {/* <Scroll> */}
          <motion.group
            position={[max768 || viewport.width<viewport.height?1.6:0 + responsiveRatio*0, max768?0: 0, max768?0:0]}
            scale={[responsiveRatio,responsiveRatio,responsiveRatio]}
            animate={{
              y: section === 0? 0: max768? 1: 0
            }}
          >
            <Model1 section={section}/>
          </motion.group>
        {/* </Scroll> */}
      <motion.group scale={[brainRatio, brainRatio, brainRatio]} position={[0, max768?1:0.5, 0]}>
        <Skills section={section} clickStates={clickStates}/>
      </motion.group>
      <motion.group scale={[projectsRatio, projectsRatio, projectsRatio]} position={[0, viewport.width<viewport.height? (max768? 1.5: 1):0, 0]}>
        <MyProjects section={section} projectsState={projectsState} setVideoPosition={setVideoPosition} setScreenWidth={setScreenWidth}/>
      </motion.group>
    </>
  );
};
