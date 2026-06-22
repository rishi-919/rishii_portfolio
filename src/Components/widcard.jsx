
function Widcard({image,title,description,detail,}) {

  return (
   
    <div className="card1 w-full max-w-[380px] bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">

  <div className="bg-gradient-to-r from-teal-400 to-blue-500 p-3 flex justify-center">
    <div className="image">
      <img
        src={image}
        className="w-full max-w-[140px]"
        alt="developer"
      />
    </div>
  </div>

  <div className="p-4">
    

    <h3 className="font-bold text-lg text-gray-900">
      {title}
    </h3>

    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
      {description}
      
    </p>

    <div className="mt-3 flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
      <p className="text-xs font-semibold text-gray-700">
       {detail}
      </p>
    </div>
   <div className="flex flex-wrap gap-2 mt-2">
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
  </div>

</div>
    
   
  );
}
export default Widcard