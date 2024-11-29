const MenuButton = (props) => {
  const { label, onClick } = props;
  return (
    <button
      onClick={onClick}
      className="text-2xl xl:text-2xl font-bold cursor-pointer hover:text-indigo-600 transition-colors"
    >
      {label}
    </button>
  );
};

export const Menu = (props) => {
  const { menuOpened, setMenuOpened, isMuted, setIsMuted } = props;

  const imgSize = "w-10 h-10";

  // Function to scroll to a specific section
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpened(false); // Close the menu after scrolling
    }
  };

  return (
    <>
      <div className="z-20 fixed top-4 right-4 md:top-12 md:right-12 p-3 flex flex-row">
        {/* Mute/Unmute Button */}
        <div className="mr-2">
          <button
            className="xl:h-12 xl:w-12 bg-red-500 w-11 h-11 rounded-md flex justify-center items-center"
            onClick={() => {
              setIsMuted(!isMuted);
            }}
          >
            <img
              src={isMuted ? "./muted.png" : "./speaker.png"}
              className="w-4/5 h-4/5"
            />
          </button>
        </div>
        {/* Menu Button */}
        <div>
          <button
            className="p-3 xl:h-12 xl:w-12 bg-red-500 w-11 h-11 rounded-md"
            onClick={() => {
              setMenuOpened(!menuOpened);
            }}
          >
            <div
              className={`bg-white h-1 rounded-md w-full transition-all ${
                menuOpened ? "rotate-45 translate-y-1" : ""
              }`}
            />
            <div
              className={`bg-white h-1 rounded-md w-full my-1 xl:my-1.5 ${
                menuOpened ? "hidden" : ""
              }`}
            />
            <div
              className={`bg-white h-1 rounded-md w-full transition-all ${
                menuOpened ? "-rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>
      {/* Menu */}
      <div
        className={`z-10 fixed top-0 right-0 bottom-0 bg-white transition-all overflow-hidden flex flex-col ${
          menuOpened ? "w-full md:w-80" : "w-0"
        }`}
      >
        <div className="flex-1 flex item-start justify-center flex-col gap-6 xl:gap-10 p-8">
          <MenuButton
            label="About"
            onClick={() => scrollToSection("aboutSection")}
          />
          <MenuButton
            label="Skills"
            onClick={() => scrollToSection("skillsSection")}
          />
          <MenuButton
            label="Projects"
            onClick={() => scrollToSection("projectsSection")}
          />
          <MenuButton
            label="Contact"
            onClick={() => scrollToSection("contactSection")}
          />
          {/* Social Links */}
          <div className="flex flex-row justify-center mt-0 ">
            <a
              href="mailto:m_aalaei97@yahoo.com"
              target="_blank"
              className="m-1"
            >
              <img src="./email.png" className="w-8 h-8" />
            </a>
            <a
              href="https://github.com/MohammadRezaAalaei"
              target="_blank"
              className="m-1"
            >
              <img src="./github.png" className="w-8 h-8" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohammad-reza-aalaei/"
              target="_blank"
              className="m-1"
            >
              <img src="./linkedin.png" className="w-8 h-8" />
            </a>
            <a
              href="http://www.youtube.com/@mohammadrezaaalaei8983"
              target="_blank"
              className="m-1"
            >
              <img src="./youtube.png" className="w-8 h-8" />
            </a>
            <a
              href="https://www.researchgate.net/profile/Mohammad-Aalaei"
              target="_blank"
              className="m-1"
            >
              <img src="./researchgate.png" className="w-8 h-8" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
