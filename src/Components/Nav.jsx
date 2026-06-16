import { useState } from "react";
import logo from "../assets/logo.png";
import Navlinks from "./navlinks";
import { motion } from "motion/react"
function Nav(){
  const [isopen,setisopen]=useState(false);


    return (
        <>
        <nav className="fixed w-full h-15 left-0 top-0 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/80 z-10 font-mono">

        {/* Logo */}
        <div className="text-xl font-bold flex items-center ">
         <div className="bg-gradient-to-r from-teal-400 to-blue-500 rounded-xl h-10 w-10 flex justify-center items-center text-white">
           <span>R</span>
         </div>
          <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent font-bold ml-3">
            Rishii
          </span>
        </div>

        {/* Nav Links (Desktop) */}
        <div className="hidden md:block w-2xl">
          <motion.ul className="flex justify-around text-gray-700 text-sm font-medium">

            <Navlinks name={"About"} href="#about" />
            <Navlinks name={"Skill"} href="#skill" />
            <Navlinks name={"Certificates"} href="#certificates" />
            <Navlinks name={"Projects"} href="#projects" />
            <Navlinks name={"Contact"} href="#contact" />

            <li>
              <i className="fa-solid fa-moon cursor-pointer"></i>
            </li>

          </motion.ul>
        </div>

        {/* Hamburger Button (Mobile) */}
        <button
          className="text-3xl md:hidden"
          onClick={() => setisopen(!isopen)}
        >
          {isopen ? <i class="fa-solid fa-xmark"></i>: <i class="fa-solid fa-bars"></i>}
        </button>
      </nav>

      {/* Mobile Menu (OUTSIDE nav is IMPORTANT) */}
      {isopen && (
        <ul className="fixed top-16 left-0 w-full bg-white/90 backdrop-blur-md flex flex-col gap-4 p-6 md:hidden text-gray-700 font-medium shadow-md z-20">

          <li><a href="#about" onClick={() => setisopen(false)}>About</a></li>
          <li><a href="#skill" onClick={() => setisopen(false)}>Skill</a></li>
          <li><a href="#certificates" onClick={() => setisopen(false)}>Certificates</a></li>
          <li><a href="#projects" onClick={() => setisopen(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setisopen(false)}>Contact</a></li>

        </ul>
      )}
    </>
  );
}
export default Nav