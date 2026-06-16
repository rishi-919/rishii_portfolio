import Header from "./header";
import { motion } from "motion/react"

function Contact(){
    return(
        <section id="contact" className="min-h-screen font-serif " style={{
    background: `
      radial-gradient(ellipse at 70% 50%, #c7ddfa 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, #d1eaff 0%, transparent 50%),
      linear-gradient(160deg, #eaf3ff 0%, #dbeefe 50%, #e8f4ff 100%)
    `
  }}>
    <Header title="Contact" name="Get In Touch." detail="Have a project in mind? Let's build  together."></Header>
    <div className="w-1xl p-3">
        <div className=" flex justify-center flex-wrap p-7 gap-9">
            <div className="h-32 w-48 bg-amber-50 rounded-xl flex justify-center items-center flex-col">
                <div className="h-15 w-15 bg-red-500 rounded-2xl flex justify-center items-center text-2xl text-white">
                <i class="fa-solid fa-envelope"></i>
                </div>
                <p className="font-bold ">Email</p>
                <p className="text-xs text-gray-500">rishisaurabh46@gmail.com</p>
                <p className="text-xs text-gray-500">Drop me an Email anytime</p>
            </div>
            <div className="h-32 w-48 bg-amber-50 rounded-xl flex justify-center items-center flex-col">
                <div className="h-15 w-15 bg-blue-500 rounded-2xl flex justify-center items-center text-2xl text-white">
                    <i class="fa-brands fa-linkedin"></i>
                </div>
                <p className="font-bold ">Linkdin</p>
                <p className="text-xs text-gray-500">rishi-saurabh-307bba226</p>
                <p className="text-xs text-gray-500">Connect with me professionally.</p>
            </div>
            <div className="h-32 w-48 bg-amber-50 rounded-xl flex justify-center items-center flex-col">
                <div className="h-15 w-15 bg-gray-500 rounded-2xl flex justify-center items-center font-2xl text-white">
                  <i class="fa-brands fa-github "></i>
                </div>
                <p className="font-bold ">Github</p>
                <p className="text-xs text-gray-500">rishi-919</p>
                <p className="text-xs text-gray-500">Check Out my code.</p>
            </div>
            
            
               
            
        </div>
         <div className=" flex justify-center flex-wrap mt-7 gap-9 p-7" >
            <div className=" w-160 text-white rounded-xl bg-linear-to-r from-teal-400 to-blue-500  font-bold text-center">
                <h1 className=" text-xl mt-3">
                    
                    Ready to Collaborate?
                    </h1>
                    <p className="text-sm ">
                        I'm currently open to new opportunities and interesting projects.
                    </p>
                    <div className="flex justify-center items-center m-3" >
                      <motion.a href="mailto:rishisaurabh46@gmail.com" className="bg-amber-50 h-9 w-36 rounded-sm flex justify-center items-center p-3 gap-2 text-cyan-600"
                       whileHover={{ scale: 1.1 }}
                    >
                   <i className="fa-solid fa-envelope"></i>
                    Say Hello
                    </motion.a>
                    </div>
                   
                    </div>
         </div>
        
    </div>
    

  </section>
    )
}
export default Contact