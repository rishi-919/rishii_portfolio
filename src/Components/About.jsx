import Header from "./header"
function About(){
    return(
        <>
        <section  id="about"
  className="min-h-screen font-serif px-4 md:px-8 py-10 overflow-x-hidden"
  style={{
    background: `
      radial-gradient(ellipse at 70% 50%, #c7ddfa 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, #d1eaff 0%, transparent 50%),
      linear-gradient(160deg, #eaf3ff 0%, #dbeefe 50%, #e8f4ff 100%)
    `,
  }}
>
  <Header title="About Me" name="Introduction" />

  
  <div className="flex flex-col lg:flex-row items-center justify-center gap-10 mt-10">

    {/* Intro Text */}
    <div className="max-w-xl text-gray-700 text-sm md:text-base leading-relaxed">
      Hello, I'm Rishi Saurabh, an aspiring Full-Stack Developer from India
      with a strong interest in building modern, responsive, and user-friendly
      web applications.

      I have learned HTML, CSS, and JavaScript at a solid level and am
      currently improving my skills in React and the MERN stack. My focus is
      on writing clean code, understanding core web development concepts, and
      building real-world projects that solve practical problems.

      I enjoy working on frontend development and love creating smooth UI
      experiences with modern tools like Tailwind CSS and Framer Motion.

      Currently, I am focused on becoming job-ready as a full-stack developer
      in the Indian tech industry by strengthening my development skills,
      building projects, and exploring backend technologies.
    </div>

    
    <div className="w-full max-w-xl flex flex-wrap justify-center gap-8">

      
      <div className="h-24 w-[140px] sm:w-[180px] bg-gray-100 rounded-xl p-3 flex flex-col items-center justify-center">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          300+
        </h3>
        <h6 className="text-sm text-gray-600">Problems Solved</h6>
      </div>

      <div className="h-24 w-[140px] sm:w-[180px] bg-gray-100 rounded-xl p-3 flex flex-col items-center justify-center">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          3+
        </h3>
        <h6 className="text-sm text-gray-600">Projects Built</h6>
      </div>

      <div className="h-24 w-[140px] sm:w-[180px] bg-gray-100 rounded-xl p-3 flex flex-col items-center justify-center">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          MERN
        </h3>
        <h6 className="text-sm text-gray-600">Learning Stack</h6>
      </div>

      <div className="h-24 w-[140px] sm:w-[180px] bg-gray-100 rounded-xl p-3 flex flex-col items-center justify-center">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          2028
        </h3>
        <h6 className="text-sm text-gray-600">Graduation</h6>
      </div>

      
      <div className="w-full rounded-xl bg-gradient-to-r from-teal-400 to-blue-500 p-4 text-white shadow-lg">
        <h3 className="text-sm">BEU</h3>

        <h3 className="font-bold text-sm md:text-base">
          B.Tech Electronics & Communication Engineering
        </h3>

        <p className="text-sm opacity-90 mt-1">
          Currently Pursuing
        </p>
      </div>

    </div>
  </div>
</section>
        </>
    )
}
export default About