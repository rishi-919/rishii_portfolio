import Header from "./header";
import  Widcard  from "./widcard";
import devimage from "../assets/full-stack-developer.png"
import copimage from "../assets/competitive-programmer.png"
function Work(){
    return(
        <>
         <section className="min-h-screen font-serif " style={{
    background: `
      radial-gradient(ellipse at 70% 50%, #c7ddfa 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, #d1eaff 0%, transparent 50%),
      linear-gradient(160deg, #eaf3ff 0%, #dbeefe 50%, #e8f4ff 100%)
    `
  }}>
  <Header  title="What i Do" name={"My Roles"}> </Header>
  <div className="cardsection flex items-center justify-center gap-17 flex-wrap py-7 ">

        
    <Widcard
  image={devimage}
  title="Full-Stack Developer"
  description="Building responsive web applications using React, JavaScript and the MERN stack."
  detail="Passionate about building startup-level projects."
/>
    <Widcard image={copimage}
  title="Competitive Programmer"
  description="Dedicated to solving algorithmic problems  
and improving problem-solving skills on LeetCode."
detail="Solving Problen On LeetCode"></Widcard>
  </div>

  </section>
        </>
    )
}
export default Work