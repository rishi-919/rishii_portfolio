import Icons from "./heroicons"
function Footer(){
    return(
        <div className="flex justify-center flex-wrap  gap-9 p-7 outline-gray-300  z-10 font-mono" style={{
    background: `
      radial-gradient(ellipse at 70% 50%, #c7ddfa 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, #d1eaff 0%, transparent 50%),
      linear-gradient(160deg, #eaf3ff 0%, #dbeefe 50%, #e8f4ff 100%)
    `
  }}>
            <div>
                 <span className="bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent font-bold ml-3 text-start" >Rishi Saurabh</span>
            <p className="text-gray-400"> Electronics & Communication Engg. @ BEU </p>
            </div>
            <div className="flex">
               <Icons link="https://github.com/rishi-919/"iconlink={<i className="fa-brands fa-github"></i>}/>
                
                
                <Icons link="https://www.linkedin.com/in/rishi-saurabh-307bba226/"iconlink={<i className="fa-brands fa-linkedin"></i>}/>
               
                <Icons link={"https://leetcode.com/u/eEiCNFFenI/"} iconlink={  <i class="fa-brands fa-leetcode"></i>}></Icons>
                
               <Icons link="mailto:rishisaurabh46@gmail.com"iconlink={<i className="fa-solid fa-envelope"></i>}/>
               

             <Icons link="https://www.instagram.com/rishii_919" iconlink={<i className="fa-brands fa-square-instagram"></i>}/>
            </div>
          
            <div>
                <span className="text-gray-400">
                    © 2026 Rishi saurabh. Built with React & ❣️
                </span>
            </div>
        </div>
    )
}
export default Footer