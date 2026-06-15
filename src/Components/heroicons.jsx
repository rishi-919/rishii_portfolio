import { motion } from "motion/react";

function Icons({ iconlink, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.3 }}
      className="w-10 h-10
      rounded-lg
      bg-gray-400/10
      border border-gray-400/25
      shadow-[0_4px_15px_rgba(255,161,22,0.125)]
      flex items-center justify-center ml-3"
    >
      {iconlink}
    </motion.a>
  );
}

export default Icons;