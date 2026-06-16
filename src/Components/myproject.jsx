import Header from "./header"
import travelstrip from "../assets/Screenshot 2026-06-07 122814.png"
function Project(){
    return(
        <section id="projects" className="min-h-screen font-serif " style={{
    background: `
      radial-gradient(ellipse at 70% 50%, #c7ddfa 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, #d1eaff 0%, transparent 50%),
      linear-gradient(160deg, #eaf3ff 0%, #dbeefe 50%, #e8f4ff 100%)
    `
  }}>
    <Header title="Projects" name="My Work" detail="Projects I've built with passion"></Header>

    <div className="cardsection flex items-center justify-center gap-17 flex-wrap py-7 ">
        <div className="group relative w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-lg hover:-translate-y-2 transition-all duration-500">

  {/* Image */}
  <div className="overflow-hidden">
    <img
      src={travelstrip}
      alt="Project"
      className="h-40 w-full object-cover transition duration-700 group-hover:scale-110"
    />
  </div>

  {/* Content */}
  <div className="p-4">
    <span className="inline-block px-2 py-1 text-[10px] font-semibold rounded-full bg-cyan-500/20 text-cyan-300">
      Featured
    </span>

    <h2 className="mt-3 text-lg font-bold text-black">
      TravelStrip
    </h2>

    <p className="mt-2 text-sm text-gray-400 leading-relaxed">
    
Explore amazing destinations and handpicked accommodations with ease.
    </p>

    {/* Tech Stack */}
    <div className="mt-4 flex flex-wrap gap-2">
     <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    MongoDb
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    Express
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    React
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    Node.Js
  </span>
    </div>

    {/* Buttons */}
    <div className="mt-4 flex gap-2">
      <button className="flex-1 rounded-lg border bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm text-white transition">
        GitHub
      </button>

      <button className="flex-1 rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm font-medium text-white">
        Live
      </button>
    </div>
  </div>
</div>
<div className="group relative w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-lg hover:-translate-y-2 transition-all duration-500">

  {/* Image */}
  <div className="overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"
      alt="Project"
      className="h-40 w-full object-cover transition duration-700 group-hover:scale-110"
    />
  </div>

  {/* Content */}
  <div className="p-4">
    <span className="inline-block px-2 py-1 text-[10px] font-semibold rounded-full bg-cyan-500/20 text-cyan-300">
      Featured
    </span>

    <h2 className="mt-3 text-lg font-bold text-black">
      AI Interview Platform
    </h2>

    <p className="mt-2 text-sm text-gray-400 leading-relaxed">
      AI-powered mock interview platform with instant feedback and progress tracking.
    </p>

    {/* Tech Stack */}
    <div className="mt-4 flex flex-wrap gap-2">
     <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    MongoDb
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    Express
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    React
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    Node.Js
  </span>
    </div>

    {/* Buttons */}
    <div className="mt-4 flex gap-2">
      <button className="flex-1 rounded-lg border bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm text-white transition">
        GitHub
      </button>

      <button className="flex-1 rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm font-medium text-white">
        Live
      </button>
    </div>
  </div>
</div>
<div className="group relative w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-lg hover:-translate-y-2 transition-all duration-500 ">

  {/* Image */}
  <div className="overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"
      alt="Project"
      className="h-40 w-full object-cover transition duration-700 group-hover:scale-110"
    />
  </div>

  {/* Content */}
  <div className="p-4">
    <span className="inline-block px-2 py-1 text-[10px] font-semibold rounded-full bg-cyan-500/20 text-cyan-300">
      Featured
    </span>

    <h2 className="mt-3 text-lg font-bold text-black">
      AI Interview Platform
    </h2>

    <p className="mt-2 text-sm text-gray-400 leading-relaxed">
      AI-powered mock interview platform with instant feedback and progress tracking.
    </p>

    {/* Tech Stack */}
    <div className="mt-4 flex flex-wrap gap-2">
     <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    MongoDb
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    Express
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    React
  </span>

  <span className="px-2 py-1 text-[10px] font-semibold rounded-md border border-cyan-400 text-cyan-500">
    Node.Js
  </span>
    </div>

    {/* Buttons */}
    <div className="mt-4 flex gap-2">
      <button className="flex-1 rounded-lg border bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm text-white transition">
        GitHub
      </button>

      <button className="flex-1 rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm font-medium text-white">
        Live
      </button>
    </div>
  </div>
</div>
    </div>
   
  </section>
    )
}
export default Project