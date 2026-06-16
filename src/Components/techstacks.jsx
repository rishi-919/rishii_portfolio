import Header from "./header"
import Icons from "./heroicons"
function Techstack(){
    return (
        <>
        <section   id="skill" className=" min-h-screen " style={{
    background: `
      radial-gradient(ellipse at 70% 50%, #c7ddfa 0%, transparent 80%),
      radial-gradient(ellipse at 20% 90%, #d1eaff 0%, transparent 70%),
      linear-gradient(160deg, #eaf3ff 0%, #dbeefe 50%, #e8f4ff 100%)
    `
  }}>

     <Header title="Skills" name="Tech Stack." detail="Technologies I work with regularly"></Header>
     
<div className="max-w-5xl mx-auto p-7">
    
     <div className="language  bg-amber-50 p-7   rounded-2xl ">
     <h1 className="text-xl mb-3 font-bold">.TechStacks</h1>
     <div className="icontab flex justify-center p-3 flex-wrap">
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" className="w-8 h-8" />}></Icons>

     </div>
     
     </div>
     <div className="language  bg-amber-50 p-7 mt-16 rounded-2xl">
     <h1 className="text-xl mb-3 font-bold">.Technologies & Framework</h1>
     <div className="icontab flex justify-center p-3 gap-3 flex-wrap">

<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" className="w-8 h-8" />}></Icons>
<Icons iconlink={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" className="w-8 h-8" />}></Icons>
     </div>
     
     </div>
     </div>
        </section>
        </>
    )
}
export default Techstack