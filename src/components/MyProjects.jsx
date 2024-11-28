import { motion } from "framer-motion-3d"
import React, { useEffect, useRef, useState } from 'react'
import { useAnimations, useGLTF, useVideoTexture } from '@react-three/drei'
import HolographicMaterial from "./HolographicMaterial.jsx"
import { MeshBasicMaterial } from "three"
import { Html } from '@react-three/drei';
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { useAnimation } from "framer-motion"

export function MyProjects(props) {
    const [userInteracted, setUserInteracted] = useState(false);
    const { section, projectsState, setVideoPosition, setScreenWidth} = props
    const {  nodes, materials, animations } = useGLTF('/models/projects/projects.gltf')
    const [bitRate, setBitRate] = useState(1)
    const group = useRef()
    const { actions } = useAnimations(animations, group)
    const screenPt1 = useRef()
    const screenPt2 = useRef()
    // Load the video texture
    const screenRef = useRef()
    const { camera, size } = useThree();
    useEffect(() => {
        
        if (actions && animations.length > 0) {
        actions["falling"].fadeIn(0.5).play(); // Play the first animation
        //   actions[animations[1].name]?.play(); // Play the first animation
        }

        
    }, [actions, animations]);

    useEffect(() => {
        if (section === 2) {
        setTimeout(() => {
            actions["falling"].reset().fadeOut(0.5)
            actions["standing3"].reset().fadeIn(0.5).play()

        }, 1000);
        }
        else {  
            actions["standing3"].reset().fadeOut(0.5)
            actions["falling"].reset().fadeIn(0.5).play()
        }
    },[section])
  
    useEffect(() => {
        const handleUserInteraction = () => {
        setUserInteracted(true);
        document.removeEventListener('click', handleUserInteraction);
        document.removeEventListener('touchstart', handleUserInteraction);

        };

        document.addEventListener('click', handleUserInteraction);
        document.addEventListener('touchstart', handleUserInteraction);


        return () => {
            document.removeEventListener('click', handleUserInteraction);
            document.removeEventListener('touchstart', handleUserInteraction);

        };
    }, []);

    useFrame(() => {
        if (screenRef.current) {
        // Project the 3D object's position to 2D screen coordinates
            const vector = new THREE.Vector3();
            const pt1 = new THREE.Vector3()
            const pt2 = new THREE.Vector3()
            vector.copy(screenRef.current.getWorldPosition(vector));
            vector.project(camera);

            pt1.copy(screenPt1.current.getWorldPosition(pt1));
            pt1.project(camera);

            pt2.copy(screenPt2.current.getWorldPosition(pt2));
            pt2.project(camera);


            // Convert from normalized device coordinates to screen coordinates
            const x = (vector.x * 0.5 + 0.5) * size.width;
            const y = (vector.y * -0.5 + 0.5) * size.height;

            const pt1x = (pt1.x * 0.5 + 0.5) * size.width;
            const pt2x = (pt2.x * 0.5 + 0.5) * size.width;
            
            const screenWidth = Math.abs(pt2x - pt1x)
            setScreenWidth(screenWidth)
            // Update the video position state
            setVideoPosition({ x, y });
        }
    });
    let index
    useEffect(() => {
        index = projectsState.findIndex(item => item)
    }, [projectsState])
    // Get the underlying video element
    return (
        <motion.group {...props} dispose={null} ref={group}
                scale={0}
                animate={{
                    scale: section === 2 ? 1 : 0
                }}
                transition={{
                    duration: 0.5,
                    ease: [0.43, 0.13, 0.28, 0.95],
                }}
                onAnimationComplete = {() => {
                    if (section === 2) {
                        setTimeout(
                            () => {
                                document.getElementById("video-container").style.opacity = "1"
                            }, 1000
                        )
                    }
                    else {
                        document.getElementById("video-container").style.opacity = "0"
                    }
                }}
        >
                <motion.group
                    animate = {{
                        rotateY: Math.PI * 2
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity
                    }}
                >
                <motion.mesh geometry={nodes.webPresentation.geometry} 
                        animate = {{
                            y: projectsState.findIndex(item => item) === 0? 0.6: 1,
                            scale: projectsState.findIndex(item => item) === 0? 1.5: 0
                        }}
                >
                <HolographicMaterial/>
                </motion.mesh>
            </motion.group>
            <group name="Armature">
            <motion.group position={[2,.5,0]} rotation={[0,Math.PI*1.4,0]}
                animate={
                    {
                    y: (() => {if(section === 2) {return 0.5} else{return 10}})(),
                    x: section === 2? 2: 0,
                    scale: section === 2 || section === 0? 1: 5
                    }
                }
                transition={{duration: 1.1, delay: 0}}
            >
            <primitive object={nodes.Hips} />
            <skinnedMesh name="avaturn_body" geometry={nodes.avaturn_body.geometry} material={materials['avaturn_body_material.004']} skeleton={nodes.avaturn_body.skeleton} />
            <skinnedMesh name="avaturn_hair_0" geometry={nodes.avaturn_hair_0.geometry} material={materials['avaturn_hair_0_material.003']} skeleton={nodes.avaturn_hair_0.skeleton} />
            <skinnedMesh name="avaturn_look_0" geometry={nodes.avaturn_look_0.geometry} material={materials['avaturn_look_0_material.003']} skeleton={nodes.avaturn_look_0.skeleton} />
            <skinnedMesh name="avaturn_shoes_0" geometry={nodes.avaturn_shoes_0.geometry} material={materials['avaturn_shoes_0_material.003']} skeleton={nodes.avaturn_shoes_0.skeleton} />
            </motion.group>
            </group>
            <mesh ref={screenRef} geometry={nodes.screen.geometry} material={materials['Material.010']} position={[0.072, 2.425, 2.669]} rotation={[Math.PI / 2, 0, 0]} scale={0} />
            <mesh geometry={nodes.deskScreen.geometry} material={nodes.deskScreen.material} position={[0.116, 0.989, -0.046]} scale={0.673}>
                <HolographicMaterial hologramBrightness={2}/>
            </mesh>
        <mesh name="screenPt1" ref={screenPt1} geometry={nodes.screenPt1.geometry} material={nodes.screenPt1.material} position={[1.9, 1.454, 2.669]} scale={0} />
        <mesh name="screenPt2" ref={screenPt2} geometry={nodes.screenPt2.geometry} material={nodes.screenPt2.material} position={[-1.653, 1.454, 2.669]} scale={0} />
            <mesh geometry={nodes.Cube006.geometry} material={materials['Material.025']} position={[0.135, 3.551, 0.474]} rotation={[0, 0, -Math.PI]} />
            <mesh geometry={nodes.Cylinder008.geometry} material={materials['Material.026']} position={[0.069, 3.692, 2.628]} rotation={[-Math.PI, 0, Math.PI / 2]} scale={[0.075, 2.05, 0.075]} />
            <mesh geometry={nodes.Cylinder009.geometry} material={materials['Material.008']} position={[1.715, 3.773, 2.665]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.015, 0.05, 0.015]} />
            <mesh geometry={nodes.Cylinder010.geometry} material={materials['Material.008']} position={[-1.749, 3.773, 2.665]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.015, 0.05, 0.015]} />
            <mesh geometry={nodes.Plane.geometry} material={materials['Material.027']} position={[0.08, 2.577, 2.695]} rotation={[Math.PI / 2, 0, -Math.PI]} scale={[1.182, 1, 1]} />
            <mesh geometry={nodes.Cylinder012.geometry} material={materials.Material} position={[2.106, 1.156, 2.701]} rotation={[-Math.PI, 0, Math.PI / 2]} scale={[0.035, 0.025, 0.035]} />
            <motion.group
                animate = {{
                    rotateY: Math.PI * 2
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity
                }}
            >
                <motion.mesh geometry={nodes.minimalSurface.geometry}
                    animate = {{
                        y: projectsState.findIndex(item => item) === 6? 0.9: 1,
                        scale: projectsState.findIndex(item => item) === 6? 0.9: 0
                    }}
                >
                    <HolographicMaterial/>
                </motion.mesh>
            </motion.group>
            <mesh geometry={nodes.Cube001.geometry} material={materials['Material.030']} position={[0.024, 0.743, -0.064]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.835, 1, 0.772]} />
            <mesh geometry={nodes.Cube002.geometry} material={materials['Material.022']} position={[0.024, 1, -0.064]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.883, 0.04, 0.816]} />
            <mesh geometry={nodes.Cylinder002.geometry} material={materials['Material.023']} position={[-1.129, 1.305, -0.786]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.03, 1, 0.03]} />
            <mesh geometry={nodes.Cylinder004.geometry} material={materials['Material.023']} position={[-1.129, 1.305, 0.607]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.03, 1, 0.03]} />
            <mesh geometry={nodes.Cylinder005.geometry} material={materials['Material.023']} position={[1.175, 1.305, 0.607]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.03, 1, 0.03]} />
            <mesh geometry={nodes.Cylinder006.geometry} material={materials['Material.023']} position={[0.716, 1.305, 1.089]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.03, 1, 0.03]} />
            <mesh geometry={nodes.Cylinder007.geometry} material={materials['Material.023']} position={[-0.676, 1.305, 1.089]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.03, 1, 0.03]} />
            <mesh geometry={nodes.Cube005.geometry} material={materials['Material.009']} position={[0.018, 3.719, -0.155]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.679, 1, 0.554]} />
            <mesh geometry={nodes.towel_02_white001005.geometry} material={materials.M_01___Default} position={[0, 0, 1.018]} />
            <mesh geometry={nodes.Cube003.geometry} material={nodes.Cube003.material} position={[0.024, 0.426, -0.091]} />
            <motion.group
                animate = {{
                    rotateY: Math.PI * 2
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity
                }}
            >
                    <mesh  scale={0.26} />
                <motion.mesh geometry={nodes.wardrobe.geometry} position={[0.247, 0.214, 0.059]}
                        animate = {{
                            y: projectsState.findIndex(item => item) === 1? 1: 1,
                            scale: projectsState.findIndex(item => item) === 1? 0.34: 0
                        }}
                >
                    <HolographicMaterial enableBlinking = {false} blinkFresnelOnly = {false} enableAdditive = {false}/>
                </motion.mesh>
            </motion.group>
            <motion.group
                animate = {{
                    rotateY: Math.PI * 2
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity
                }}
            >
                <motion.mesh geometry={nodes.preFab001.geometry}
                        animate = {{
                            y: projectsState.findIndex(item => item) === 4? 0.8: 1,
                            scale: projectsState.findIndex(item => item) === 4? 1.2: 0
                        }}
                >
                <HolographicMaterial/>
                </motion.mesh>
            </motion.group>
            <motion.group
                animate = {{
                    rotateY: Math.PI * 2
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity
                }}
            >
                <motion.mesh geometry={nodes.swarm.geometry}
                        animate = {{
                            y: projectsState.findIndex(item => item) === 5? 0.8: 0.8,
                            scale: projectsState.findIndex(item => item) === 5? 1.2: 0
                        }}
                >
                <HolographicMaterial/>
                </motion.mesh>
            </motion.group>
            <motion.group
                animate = {{
                    rotateY: Math.PI * 2
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity
                }}
            >
                <motion.mesh geometry={nodes.housingAutomata001.geometry}
                    animate = {{
                        y: projectsState.findIndex(item => item) === 3? 0.8: 1,
                        scale: projectsState.findIndex(item => item) === 3? 1.2: 0
                    }}
                >           
                    <HolographicMaterial enableBlinking = {false} blinkFresnelOnly = {false} enableAdditive = {false}   />
                </motion.mesh>
            </motion.group>
            <motion.group
                animate = {{
                    rotateY: Math.PI * 2
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity
                }}
            >
                <motion.group
                    animate = {{
                        y: projectsState.findIndex(item => item) === 2? 0.8: 1,
                        scale: projectsState.findIndex(item => item) === 2? 1.5: 0
                    }}
                >
                <mesh geometry={nodes.ai.geometry}><HolographicMaterial/></mesh>
                </motion.group>
            </motion.group>
        </motion.group>
    )
}

useGLTF.preload('/models/projects/projects.gltf')