import Header from "./header"
import certimg from "../assets/Screenshot 2026-05-25 180346.png"
function Acheivment(){
    return(
        <section id= "certificates" className="min-h-screen font-serif " style={{
    background: `
      radial-gradient(ellipse at 70% 50%, #c7ddfa 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, #d1eaff 0%, transparent 50%),
      linear-gradient(160deg, #eaf3ff 0%, #dbeefe 50%, #e8f4ff 100%)
    `
  }}>
    <Header title="Certificates" name="Achievements." detail="My certifications and accomplishments"></Header>
      <div className="flex justify-center gap-7 p-7 flex-wrap">
        <div className="group w-full max-w-[280px] bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

  {/* Image */}
  <div className="overflow-hidden">
    <img
      src={certimg}
      alt="IBM Web Development Certificate"
      className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
    />
  </div>

  {/* Content */}
  <div className="p-5">
    
    <span className="inline-block px-2 py-1 text-[11px] font-semibold rounded-md bg-blue-100 text-blue-700">
      Certificate
    </span>

    <h3 className="mt-3 text-lg font-bold text-gray-800">
      IBM Web Development
    </h3>

    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
      Web Development Fundamentals Certificate covering HTML, CSS,
      JavaScript and responsive web design.
    </p>

    <button className="mt-4 w-full rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm font-medium text-white">
      View Certificate
    </button>

  </div>
</div>
        <div className="group w-full max-w-[280px] bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

  {/* Image */}
  <div className="overflow-hidden">
    <img
      src={certimg}
      alt="IBM Web Development Certificate"
      className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
    />
  </div>

  {/* Content */}
  <div className="p-5">
    
    <span className="inline-block px-2 py-1 text-[11px] font-semibold rounded-md bg-blue-100 text-blue-700">
      Certificate
    </span>

    <h3 className="mt-3 text-lg font-bold text-gray-800">
      IBM Web Development
    </h3>

    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
      Web Development Fundamentals Certificate covering HTML, CSS,
      JavaScript and responsive web design.
    </p>

    <button className="mt-4 w-full rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm font-medium text-white">
      View Certificate
    </button>

  </div>
</div>
        <div className="group w-full max-w-[280px] bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

  {/* Image */}
  <div className="overflow-hidden">
    <img
      src={certimg}
      alt="IBM Web Development Certificate"
      className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
    />
  </div>

  {/* Content */}
  <div className="p-5">
    
    <span className="inline-block px-2 py-1 text-[11px] font-semibold rounded-md bg-blue-100 text-blue-700">
      Certificate
    </span>

    <h3 className="mt-3 text-lg font-bold text-gray-800">
      IBM Web Development
    </h3>

    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
      Web Development Fundamentals Certificate covering HTML, CSS,
      JavaScript and responsive web design.
    </p>

    <button className="mt-4 w-full rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 py-2 text-sm font-medium text-white">
      View Certificate
    </button>

  </div>
</div>
    </div>
    
  </section>
    )
}
export default Acheivment