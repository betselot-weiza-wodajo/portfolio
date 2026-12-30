
import { motion } from "framer-motion";
import Spline from '@splinetool/react-spline';
import { useEffect, useRef } from "react";
import Typed from "typed.js";

const HeroSection = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["Building What's Best<br/>Reliable Results"],
      typeSpeed: 60,
      backSpeed: 30,
      showCursor: true,
      cursorChar: "|",
      loop: true,
    });

    return () => {
      // Destroy Typed instance during cleanup to prevent memory leaks
      typed.destroy();
    };
  }, []);

  return (
    <section id="home" className="h-screen bg-gradient-to-b
    from-[#520936] via-[#24041a] to-black flex xl:flex-row
    flex-col-reverse items-center justify-between lg:px-24 px-10
    relative overflow-hidden">
{/* left side */}

<div className="z-40 xl:mb-0 mb-[20%]">
    <motion.h1 
    initial={{ opacity: 0, y: 80 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
        duration: 1.5,
        type: "spring",
        stiffness: 40,
        delay: 1.3,
        damping: 25,
        
    }}
    className="text-5xl md:text-7xl 
    lg:text-8xl font-bold z-10 mb-4 text-white">
        <span ref={el}></span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.2,
        type: "spring",
        stiffness: 40,
        delay: 1.5,
        damping: 25,
      }}
      className="text-pink-200 text-2xl md:text-3xl font-semibold mb-6"
    >
      &ldquo;Let&rsquo;s build something that people remember!&rdquo;
    </motion.p>
   
    
        <motion.p
         className="text-base md:text-lg lg:text-xl text-pink-100/90 max-w-2xl"


    initial={{ opacity: 0, y: 80 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
        duration: 1.5,
        type: "spring",
        stiffness: 40,
        delay: 1.8,
        damping: 25,
    }}
        >


    I build web experiences that don&rsquo;t just look good, they perform.<br/>
    Web development done with precision and purpose — your next digital business starts here.
    
        </motion.p>
    
</div>


{/* right side image */}

 <Spline
  className="absolute top-[-20%] right-0 lg:top-0 xl:top-auto xl:right-[-30%] w-full h-full xl:w-1/2"
  scene="https://prod.spline.design/61xdbT5oSeepR7Im/scene.splinecode"
 />

    </section>
  )
}

export default HeroSection