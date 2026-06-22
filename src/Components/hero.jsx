import { motion } from "motion/react"
import hero from "../assets/hero.png"
import Icons from "./heroicons"
function Hero(){
    return(
        <>

    <section className=" min-h-screen mt-20 mx-auto max-w-5xl  flex gap-35 p-8 flex-wrap font-serif ">
    
    <div className="heromain1 ">

    <div className=" bg-cyan-100 inline-flex items-center gap-2 px-3 py-2 rounded-2xl">
  {/* Ping dot */}
  <span className="relative flex h-3 w-3">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
  </span>

  <span className="text-sm font-medium text-gray-700">
    Available for Opportunities
  </span>

</div>
<div className="intro mt-7 ml-4">
     <h1 className="text-6xl font-bold">Hi,I am</h1>
     <span className="text-7xl bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent font-bold ">Rishi.</span>
     <h1 className="text-4xl font-bold  my-5">I'm a 
        <span className="text-3xl bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent font-bold ml-2 " >
        Developer.
        </span>
        </h1>
        <div className="iconstabs flex">
           <Icons link="https://github.com/rishi-919/"iconlink={<i className="fa-brands fa-github"></i>}/>
                
                
                <Icons link="https://www.linkedin.com/in/rishi-saurabh-307bba226/"iconlink={<i className="fa-brands fa-linkedin"></i>}/>
               
                <Icons link={"https://leetcode.com/u/eEiCNFFenI/"} iconlink={  <i class="fa-brands fa-leetcode"></i>}></Icons>
                
               <Icons link="mailto:rishisaurabh46@gmail.com"iconlink={<i className="fa-solid fa-envelope"></i>}/>
        </div>
      <motion.a
  href="/resume.pdf"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  className="mt-7 w-52 h-14 bg-linear-to-r from-teal-400 to-blue-500 rounded-lg flex items-center justify-center cursor-pointer shadow-lg"
>
  <span className="text-white font-semibold text-sm flex items-center gap-2">
    Resume Download
    <i className="fa-solid fa-arrow-down"></i>
  </span>
</motion.a>

        

</div>

</div>
<motion.div className="heromain2 " animate={{ y: [0, -15, 0] }}
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}>
<img
  src={hero}
  alt="Hero"
  className="w-full max-w-[520px] h-auto object-contain"
/>
</motion.div>
   
<motion.div
  className="-mt-44 w-full flex justify-center items-center "
  animate={{ y: [0, -15, 0] }}
  transition={{
    duration: 1,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  <p>
    Scroll Down <i className="fa-solid fa-arrow-down"></i>
  </p>
</motion.div>
    </section>


      </>

    )
}
export default Hero