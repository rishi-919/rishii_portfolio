function Header({title,name,detail=""}){
    return(
        <>
        <div className="pt-9">     
<div  className="flex items-center justify-center gap-3"  >
  <span className="block w-8 h-0.5 bg-cyan-400 rounded" />
  <span className="text-xs font-bold tracking-widest uppercase text-cyan-400" >{title}</span>
  <span className="block w-8 h-0.5 bg-cyan-400 rounded" />
</div>


<h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent ">{name}</h1>
<span className="text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent flex justify-center  mt-1" >{detail}</span>

<div className="flex items-center justify-center gap-2 mb-6 mt-1">
  
  <span className="w-10 h-0.5 bg-cyan-400/50 rounded" />
  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
  <span className="w-10 h-0.5 bg-cyan-400/50 rounded" />
</div>

</div> 
        </>
    )
}
export default Header