import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import betselotPhoto from "../assets/image/image.png"

const STARS = [
  { top: "12%", left: "14%", opacity: 0.45 },
  { top: "24%", left: "78%", opacity: 0.35 },
  { top: "38%", left: "32%", opacity: 0.5 },
  { top: "52%", left: "86%", opacity: 0.28 },
  { top: "64%", left: "18%", opacity: 0.42 },
  { top: "74%", left: "62%", opacity: 0.38 },
  { top: "18%", left: "54%", opacity: 0.32 },
  { top: "82%", left: "40%", opacity: 0.48 },
  { top: "45%", left: "8%", opacity: 0.3 },
  { top: "60%", left: "72%", opacity: 0.55 },
]

const AboutSection = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const introRef = useRef(null)
  const starsRef = useRef([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // title animation
      gsap.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        {
          y: -300,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      )
      // intro animation
      gsap.fromTo(
        introRef.current,
        { y: 100, opacity: 0, filter: "blur(10px)" },
        {
          y: -400,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      )

      // stars animation with different speed and direction
      starsRef.current.forEach((star, index) => {
        if (!star) return
        const direction = index % 2 === 0 ? 1 : -1
        const speed = 0.5 + (index % 5) * 0.1

        gsap.to(star, {
          x: `${direction * (100 + index * 20)}px`,
          y: `${direction * -50 + index * 10}px`,
          rotation: 360 * direction,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: speed,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const addToStars = (el) => {
    if (el && !starsRef.current.includes(el)) {
      starsRef.current.push(el)
    }
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="h-screen relative overflow-hidden bg-gradient-to-b from-black to-[#ec489945]"
    >
      <div className="absolute inset-0 overflow-hidden">
        {/* stars */}
        {STARS.map((star, i) => (
          <div
            ref={addToStars}
            key={`star-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${10 + i * 3}px`,
              height: `${10 + i * 3}px`,
              background: "#fbcfe8",
              opacity: star.opacity,
              top: star.top,
              left: star.left,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold sm:mt-16 text-center text-white opacity-0"
        >
          About Me
        </h1>
      </div>

      <div
        ref={introRef}
        className="absolute lg:bottom-[-20rem] md:bottom-[-10rem] bottom-[-20rem] left-0 w-full flex md:flex-row flex-col justify-between lg:px-24 px-5 items-center gap-8 opacity-0"
      >
        <h3 className="text-sm md:text-2xl font-bold text-pink-100 z-50 lg:max-w-[45rem] max-w-[27rem] tracking-wider md:mt-20 sm:mt-[-40rem] mt-[-32rem] relative group transition-all duration-500 ease-in-out">
          Hi, I&rsquo;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-300 animate-pulse font-extrabold">
            Betselot,
          </span>{" "}
          <br />
          a passionate{" "}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-fuchsia-400 font-extrabold">
              Full-Stack Developer
            </span>
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-700 group-hover:w-full"></span>
          </span>{" "}
          who loves building <br />
          modern, scalable, and{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-400 font-semibold">
            user-focused
          </span>{" "}
          web applications.
          <br />
          <br />
          <span className="text-pink-100/80 group-hover:text-pink-50 transition duration-700">
            I enjoy working across both front-end and back-end technologies to bring
            ideas to life — from designing sleek interfaces to developing powerful
            server logic and databases.
          </span>
          <br />
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-500 font-bold animate-glow">
            My goal is to create digital experiences that are fast, intuitive, and
            impactful.
          </span>
        </h3>

        <img
          className="lg:h-[34rem] md:h-[24rem] h-[18rem] w-auto object-cover rounded-3xl border-2 border-pink-300/30 shadow-2xl shadow-pink-500/20"
          src={betselotPhoto}
          alt="Betselot profile"
        />
      </div>

      {/* local keyframes using plain <style> so it doesn't depend on styled-jsx */}
      <style>{`
        @keyframes glow {
          0%,100% {
            text-shadow: 0 0 10px rgba(244,114,182,0.6), 0 0 20px rgba(244,114,182,0.4);
          }
          50% {
            text-shadow: 0 0 20px rgba(251,113,133,0.9), 0 0 40px rgba(244,114,182,0.7);
          }
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

export default AboutSection
