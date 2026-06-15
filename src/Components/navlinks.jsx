import { motion } from "motion/react"

function Navlinks({name}){
    return(
    <motion.li
  className="relative cursor-pointer w-fit"
  initial="initial"
  whileHover="hover"
  variants={{
    initial: { color: "gray" }, // default text color
    hover: { color: "#22d3ee" },   // cyan-400
  }}
>
 {name}

  <motion.span
    className="absolute left-0 -bottom-1 h-0.5 bg-cyan-400"
    variants={{
      initial: { width: 0 },
      hover: { width: "100%" },
    }}
    transition={{ duration: 0.2 }}
  />
</motion.li>

    )
}

export default Navlinks