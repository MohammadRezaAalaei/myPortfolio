import React, { useEffect, useRef, useState } from 'react'
import {motion} from "framer-motion"
import "./interface.css"
import { projects } from './projectsData';
import ProjectCard from './projectsCard.jsx';
import { video } from 'framer-motion/client';
import { useThree } from '@react-three/fiber';
import ContactForm from './Contact.jsx';
import Player from '@vimeo/player';

const Section = (props) => {
    const children = props.children;
    const {mobileTop, sectionId} = props
    const {viewport} = useThree()
    return (
        <motion.section className={` sectionClass
            h-screen w-screen p-8 max-w-screen-2xl mx-auto
            flex flex-col items-start
            ${mobileTop? (viewport.width<viewport.height?'justify-start':'justify-start md:justify-center'): "justify-center"}
        `}
        id={sectionId}
        initial = {{
            opacity: 0,
            y: 50,
        }}
        whileInView={{
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: 0.5
            }
        }}
        >
            {children}
        </motion.section>
    )
};

const AboutSection = (props) => {
  
    const {menuOpened, setSection} = props;
    return (
        <Section mobileTop={true} sectionId={"aboutSection"}>
            <motion.div className={`mt-0 mb-32 md:mb-0 md:mt-20 md:ml-20 lg:mb-0 lg:mt-20`}
            animate={{
                x: menuOpened ? -2000 : 0
            }}
            transition={{
                duration: 0.7,
                ease: [0.43, 0.13, 0.28, 0.95]
            }}
            >   
                <h1 className='text-4xl lg:text-2xl xl:text-4xl text-red-400 font-extrabold leading-snug'>
                    <div className='text-4xl md:text-5xl mb-2'>
                        Hi, I'm
                    </div>
                    <div className='bg-white text-black italic'> Mohammadreza Aalaei</div>
                </h1>
                <motion.p className='text-lg text-white mt-4 xl:text-2xl'
                    initial = {{
                            opacity: 0,
                            y: 25,
                        }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                        transition: {
                            duration: 1,
                            delay: 0.5
                        }
                    }}
                >
                    I'm a 3D Web Developer, a Programmer, a Researcher,  <br/> an Architect and a 3D designer.
                </motion.p>
                <motion.button className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full mt-8 xl:text-2xl'
                    initial = {{
                        opacity: 0,
                            y: 25,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                        transition: {
                            duration: 1,
                            delay: 1.5
                        }
                    }}
                    onClick={() => {setSection(3); document.getElementById("contactSection").scrollIntoView("smooth")}}
                >
                    Contact me
                </motion.button>
            </motion.div>
        </Section>
    )
}

function SkillCard({ title, skills, isClicked, clickCard}) {
  return (
    <div
      className={`bg-gray-700 p-1 sm:p-2 rounded-md shadow-sm text-xs sm:text-sm transition-transform duration-200 hover:bg-gray-400 hover:cursor-pointer ${isClicked? "bg-gray-400":"bg-gray-700"}`}
      onClick={clickCard}

    >
      <h3 className="text-md sm:text-lg xl:text-xl font-medium mb-1 sm:mb-2">{title}</h3>
      {/* Horizontal Layout for Skills */}
      <div className="flex flex-wrap gap-1 sm:gap-2 text-xs xl:text-lg">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-gray-600 text-gray-300 px-1 sm:px-2 py-0.5 sm:py-1 rounded-md"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

const SkillsSection = (props) => {
    const {clickStates, setClickStates} = props
  // State to track hover status for each SkillCard

  // Handler to set hover state for a specific card
  const clickCard = (index) => {
    const updatedClickStates = Array(6).fill(false);
    updatedClickStates[index] = true;
    setClickStates(updatedClickStates);
  };

  return (
  <Section className="bg-gray-800 py-3 mb-10" sectionId={"skillsSection"}>
    <div className="items-center mb-10 md:mb-0 justify-end h-screen text-white font-sans flex flex-col">
      {/* Header */}
      <header className="py-4 text-center">
        <h1 className="text-2xl xl:text-2xl font-bold">My Skills And Experties</h1>
      </header>

      {/* 3D Skills Section (Larger Height) */}

      {/* Skills List (Centered at the bottom) */}
        <div className="container mx-auto flex justify-center">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            <SkillCard
              title="Python Programming"
              skills={['Core-Python', 'GHPython', 'Matplotlib', 'Numpy', 'Pandas', 'PyTorch', 'PyTorch-Geometric', 'Seaborn', 'Shapely']}
              isClicked={clickStates[0]}
              clickCard={() => clickCard(0)}
            />
            <SkillCard
              title="JavaScript & Web"
              skills={['Core-JavaScript', 'React', 'Three.js', 'Verge3D', 'HTML', 'CSS']}
              isClicked={clickStates[1]}
              clickCard={() => clickCard(1)}
            />
            <SkillCard
              title="Research & AI"
              skills={['AEC', 'Deep Learning', 'Machine Learning', 'Graph-based Deep Learning', 'GANs', 'VAE']}
              isClicked={clickStates[2]}
              clickCard={() => clickCard(2)}
            />
            <SkillCard
              title="Architectural Design"
              skills={['Architectural Design', 'Architectural Drafting']}
              isClicked={clickStates[3]}
              clickCard={() => clickCard(3)}
            />
            <SkillCard
              title="Architectural Software"
              skills={['ArchiCAD', 'AutoCAD', 'Revit']}
              isClicked={clickStates[4]}
              clickCard={() => clickCard(4)}
            />
            <SkillCard
              title="3D Modeling Software"
              skills={['3DsMax', 'Blender', 'Rhino & Grasshopper']}
              isClicked={clickStates[5]}
              clickCard={() => clickCard(5)}
            />
          </div>
        </div>
    </div>
  </Section>
  );
}


const Videos = (props) => {
  const {videoPosition, projectsState, section, isAnimating, screenWidth, isMuted, audioRef3} = props;
  const {viewport} = useThree()
  const projectsRatio =  Math.min(1, Math.max(0.3, (viewport.width / 9) ** 0.43))
  const max768 = window.innerWidth < 768
  const max1024 = window.innerWidth <= 1024
  const max1440 = window.innerWidth <= 1440
  const max4K = window.innerWidth <= 2560
  const min4K = window.innerWidth > 2560
  const videoRef = useRef(0)
  const iframeRef = useRef(null)
  const getVideoSrc = () => {
    const index = projectsState.findIndex((project) => project);
    const videoUrls = [
      "https://player.vimeo.com/video/1032843667",
      "https://player.vimeo.com/video/1033828902",
      "https://player.vimeo.com/video/1032831914",
      "https://player.vimeo.com/video/1033828120",
      "https://player.vimeo.com/video/1032862037",
      "https://player.vimeo.com/video/1032879488",
      "https://player.vimeo.com/video/1032878510",
    ];
    return `${videoUrls[index]}?badge=0&autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0&autoplay=1`;
  };
  
  useEffect(() => {
    if (section === 2 && videoRef.current) {
      // Reset the video to the start and play it
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [section])

  useEffect(() => {
    let project = projectsState.findIndex(project=>project)
    if (project !== -1) {
      audioRef3.current.pause();
      audioRef3.current.currentTime = 0
    }
  }, [projectsState])

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
      const player = new Player(iframe);
      if (isMuted) {

        // Mute the video
        player.setVolume(0).catch((error) => {
          console.error("Error muting the video:", error);
        });
      }
      else {
        player.setVolume(1).catch((error) => {
          console.error("Error muting the video:", error);
        });
      }

    }
  }, [isMuted])
  return(
      <div
        className={`m-0 p-0 absolute  ${section === 2 && !isAnimating? "block": "hidden"}`}
        id='video-container'
        style={{
          opacity: "0",
          width: screenWidth+"px",
          left: `${videoPosition.x}px`,
          top: `${videoPosition.y + window.innerHeight * 0}px`,
        }}
      >
        {projectsState.findIndex(project=>project) === -1? 
          <video
            ref={videoRef}
            className='w-full h-auto pointer-events-none'
            autoPlay
            muted
            src={"/models/projects/welcome.mp4"}
          />
          :
          <iframe
            ref={iframeRef}
            src={getVideoSrc()}
            className="w-full aspect-video"
            title="Vimeo video player"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          ></iframe>
        }
    </div>
  )
}

const ProjectsSection = (props) => {
  const {projectsState, setProjectsState, section} = props
  return (
    <Section sectionId={"projectsSection"}>
    <div className='min-h-full w-full justify-center items-end mb-10 flex'>
      <div className="items-end justify-center font-sans flex flex-row flex-wrap">
        {projects.map((category) => (
          category.projects.map((project) => (
            <ProjectCard projectsState={projectsState} setProjectsState={setProjectsState}
              key={project.title} 
              title={project.title} 
              year={project.year} 
              description={project.description} 
              details={project.details} 
              index={project.index}
              section={section}
            />
          ))
        ))}
      </div>
    
    </div>
    </Section>
  )
}

const ContactSection = () => {
  return (
    <Section sectionId={"contactSection"}>
    <div className="h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl w-full flex flex-col md:flex-row h-auto justify-center items-center">
        {/* Portrait Image */}
        <div className="flex justify-center items-center">
          <img
            src="/me.png"
            alt="Portrait of Mohammadreza"
            className="w-32 md:w-4/6 h-auto lg:w-4/6 lg:h-auto rounded-lg object-cover"
          />
        </div>

        {/* Contact Form */}
        <ContactForm/>

      </div>

    </div>
    </Section>
  );
};

function Interface(props) {
  const {
    menuOpened,
    clickStates,
    setClickStates,
    projectsState,
    setProjectsState,
    videoPosition,
    section,
    setSection,
    isAnimating,
    screenWidth,
    isMuted,
    setIsMuted
  } = props;
  
  const audioRef1 = useRef()
  const audioRef2 = useRef()
  const audioRef3 = useRef()
  const [userInteracted, setUserInteracted] = useState(false)
  useEffect(() => {
      const playAudioOnInteraction = () => {
        setIsMuted(false)
        setUserInteracted(true)
        const audio = audioRef1.current;

        audio.play()
          .then(() => {
            console.log('Audio started playing');
          })
          .catch(err => {
            console.error('Playback failed:', err);
          });

        // Remove the event listener after the first interaction
        document.removeEventListener('click', playAudioOnInteraction);
        document.removeEventListener('keydown', playAudioOnInteraction);
        document.removeEventListener('touchstart', playAudioOnInteraction);
      };

      // Attach event listeners for user interaction
      document.addEventListener('click', playAudioOnInteraction);
      document.addEventListener('keydown', playAudioOnInteraction);
      document.addEventListener('touchstart', playAudioOnInteraction);

      // Cleanup event listeners on unmount
      return () => {
        document.removeEventListener('click', playAudioOnInteraction);
        document.removeEventListener('keydown', playAudioOnInteraction);
        document.removeEventListener('touchstart', playAudioOnInteraction);
      };
    }, []);

  useEffect(() => {
    if (isMuted) {
      audioRef1.current.muted = true;
      audioRef2.current.muted = true;
      audioRef3.current.muted = true;
    } else {
      audioRef1.current.muted = false;
      audioRef2.current.muted = false;
      audioRef3.current.muted = false;
    }
  }
  , [isMuted])
  
  useEffect(() => {
    if (section === 0 && userInteracted) {
      audioRef2.current.pause();
      audioRef2.current.currentTime = 0;
      audioRef3.current.pause();
      audioRef3.current.currentTime = 0;
      audioRef1.current.play()
    }
    if (section === 1 && userInteracted) {
      audioRef1.current.pause();
      audioRef1.current.currentTime = 0;
      audioRef3.current.pause();
      audioRef3.current.currentTime = 0;
      audioRef2.current.play()
    }
    if (section === 2 && userInteracted) {
      audioRef1.current.pause();
      audioRef1.current.currentTime = 0;
      audioRef2.current.pause();
      audioRef2.current.currentTime = 0;
      audioRef3.current.play()
    }
    if (section === 3 && userInteracted) {
      audioRef1.current.pause();
      audioRef1.current.currentTime = 0;
      audioRef2.current.pause();
      audioRef2.current.currentTime = 0;
      audioRef3.current.pause()
      audioRef3.current.currentTime = 0;
    }
  }, [section, userInteracted])
  
  useEffect(() => {
    const observerOptions = {
      root: null, // Relative to the viewport
      threshold: 0.5, // Trigger when 50% of the section is in view
    };
    const sections = Array.from(document.querySelectorAll('.sectionClass'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionIndex = sections.indexOf(entry.target);
          setSection(sectionIndex)
          // You can set the current section based on the entry.target here
        }
      });
    }, observerOptions);

    
    // Observe each section
    sections.forEach((section) => observer.observe(section));

    return () => {
      // Cleanup observer
      observer.disconnect();
    };
  }, []);



  return (
    <div className="sectionsContainer w-screen">
      <AboutSection menuOpened={menuOpened} setSection={setSection}/>
      <SkillsSection clickStates={clickStates} setClickStates={setClickStates}/>
      <Videos
        videoPosition={videoPosition}
        projectsState={projectsState}
        section={section}
        isAnimating={isAnimating}
        screenWidth={screenWidth}
        isMuted={isMuted}
        audioRef3={audioRef3}
      />
      <ProjectsSection projectsState={projectsState} setProjectsState={setProjectsState} section={section} />
      <ContactSection/>
      <audio ref={audioRef1} loop>
        <source src={"./sounds/section1.mp3"} type="audio/mp3" />
      </audio>
      <audio ref={audioRef2} loop={false}>
        <source src={"./sounds/section2.mp3"} type="audio/mp3" />
      </audio>
      <audio ref={audioRef3} loop={false} id="audioRef3">
        <source src={"./sounds/section3.mp3"} type="audio/mp3" />
      </audio>
      <div className={"text-white w-full justify-center text-sm md:text-lg lg:text-xl absolute bottom-20 md:bottom-5 z-50 " + (section===3?"flex":"hidden")}>
        <p>© 2024 Mohammadreza Aalaei</p>
      </div>
    </div>
  );
}
export default Interface