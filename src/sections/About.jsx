import { useRef } from "react";
import Card from "../components/Card";
import { TechSphere } from "../components/TechSphere";
import CopyEmailButton from "../components/CopyEmailButton";
import { languages } from "../constants";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            className="absolute w-[130%] max-w-none -right-[30%] top-3 rounded-2xl shadow-2xl shadow-black/60 opacity-30 md:opacity-100 md:w-[120%] md:-right-[28%] md:top-6"
          />
          <div className="z-10">
            <p className="headtext">Hi, I'm Borhan 👋</p>
            <p className="subtext">
              Engineer by training, tinkerer by nature. Based in Toulouse, I
              build aerospace software, and I spend my spare time teaching
              machines to see, hear and move...
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-evets-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-full md:w-[50%]">
            <p className="headtext">My Toolbox</p>
            <p className="subtext">
              The languages, frameworks and tools I build and ship with
            </p>
          </div>
          <figure className="absolute left-1/2 -translate-x-1/2 top-[7rem] md:translate-x-0 md:left-[48%] md:top-[0%]">
            <TechSphere />
          </figure>
        </div>
        {/* Grid 5 (Languages) */}
        <div className="grid-black-color grid-5">
          <p className="headtext">Languages</p>
          <ul className="flex flex-col gap-3 mt-5">
            {languages.map((lang) => (
              <li key={lang.name} className="flex items-center justify-between">
                <span className="text-neutral-200">
                  {lang.name}
                  <span className="ml-2 text-sm text-neutral-500">
                    {lang.level}
                  </span>
                </span>
                <span
                  className="flex gap-1.5"
                  role="img"
                  aria-label={`${lang.level} (${lang.dots} of 5)`}
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className={`size-2.5 rounded-full ${
                        i < lang.dots ? "bg-lavender" : "bg-white/10"
                      }`}
                    />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-3xl text-gray-500 md:text-5xl">
              BEYOND THE CODE
            </p>
            <Card
              style={{ rotate: "-8deg", top: "6%", left: "4%" }}
              text="Photography"
              color="#38bdf8"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "6deg", top: "8%", left: "52%" }}
              text="AI"
              color="#818cf8"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "7deg", top: "38%", left: "2%" }}
              text="Robotics"
              color="#a78bfa"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-6deg", top: "40%", left: "50%" }}
              text="Financial Markets"
              color="#f472b6"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-5deg", top: "68%", left: "8%" }}
              text="Entrepreneurship"
              color="#2dd4bf"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "8deg", top: "70%", left: "48%" }}
              text="Kickboxing"
              color="#fbbf24"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Do you want to start a project together?
            </p>
            <CopyEmailButton />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
