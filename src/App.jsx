import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Scroll, ScrollControls, useProgress } from "@react-three/drei";
import { Experience } from "./components/Experience";
import Interface from "./components/Interface";
import { Suspense, useEffect, useState } from "react";
import { ScrollManager } from "./components/ScrollManager";
import { Menu } from "./components/Menu";
import { MotionConfig } from "framer-motion";
import { framerMotionConfig } from "./FramerMotionConfig";
import { projects } from "./components/projectsData";
import { LoadingScreen } from "./components/LoadingScreen";

function App() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [screenWidth, setScreenWidth] = useState(370)
  const [videoPosition, setVideoPosition] = useState({ x: 0, y: 0 })
  const projectsLength = projects.reduce((accumulator, project) => accumulator+ project.projects.length, 0)
  const [section, setSection] = useState(0);
  const [menuOpened, setMenuOpened] = useState(false);
  const [clickStates, setClickStates] = useState(Array(6).fill(false));
  const [projectsState, setProjectsState] = useState(Array(projectsLength).fill(false)); 


  const [isLoaded, setIsLoaded] = useState(false)


  useEffect(() => {
    setMenuOpened(false);
  }, [section]);

  return (
    // Wrapper with Tailwind gradient background
    <div className="w-full h-full bg-gradient-to-r from-black to-stone-800 ">
      <LoadingScreen isLoaded={isLoaded} setIsLoaded={setIsLoaded}/>
      <MotionConfig
        transition={{
          ...framerMotionConfig,
        }}
      >
        <Canvas
          shadows
          camera={{ position: [6, 2.5, -10], fov: 30 }}
        >
          <ScrollControls pages={4}>
            <ScrollManager section={section} onSectionChange={setSection} setIsAnimating={setIsAnimating}/>
              <Suspense>
                {isLoaded&&
                <Experience section={section} menuOpened={menuOpened} clickStates={clickStates} setClickStates={setClickStates} projectsState={projectsState} setProjectsState={setProjectsState} setVideoPosition={setVideoPosition} setScreenWidth={setScreenWidth} projectsLength={projectsLength}/>}
              </Suspense>
            <Scroll html>
              {isLoaded&& <Interface menuOpened={menuOpened} clickStates={clickStates} setClickStates={setClickStates} projectsState={projectsState} setProjectsState={setProjectsState} videoPosition={videoPosition} section={section} setSection={setSection} isAnimating={isAnimating} screenWidth={screenWidth} />}
            </Scroll>
          </ScrollControls>
        </Canvas>
        <Menu
          onSectionChange={setSection}
          menuOpened={menuOpened}
          setMenuOpened={setMenuOpened}
        />
      </MotionConfig>
    </div>
  );
}

export default App;