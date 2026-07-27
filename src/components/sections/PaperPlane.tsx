import { motion } from "framer-motion";

export default function PaperPlane() {
  return (
    <motion.div
      initial={{
        x: 0,
        y: 0,
        opacity: 1,
        rotate: 0,
      }}
      animate={{
        x: 250,
        y: -200,
        opacity: 0,
        rotate: 45,
      }}
      transition={{
        duration: 1.2,
        ease: "easeOut",
      }}
      className="text-4xl absolute"
    >
      ✈️
    </motion.div>
  );
}