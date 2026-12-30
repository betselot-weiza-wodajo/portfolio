import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const ProgressBar = () => {

    const progressBarRef = useRef(null)
    const progressFillRef = useRef(null)

  useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // create gsap animation that updates the width of the progress bar
      // based on the scroll position
      gsap.to(progressFillRef.current, {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
          onUpdate: (self) => {
            const progress = Number(self.progress.toFixed(2))

            // change color based on progress (pink/rose palette)
            if (progress > 0.75) {
              gsap.to(progressFillRef.current, { backgroundColor: "#BE185D", duration: 0.5 })
            } else if (progress > 0.5) {
              gsap.to(progressFillRef.current, { backgroundColor: "#DB2777", duration: 0.5 })
            } else if (progress > 0.1) {
              gsap.to(progressFillRef.current, { backgroundColor: "#EC4899", duration: 0.5 })
            } else {
              gsap.to(progressFillRef.current, { backgroundColor: "#F472B6", duration: 0.5 })
            }
          },
        },
      })
    })

    return () => {
      ctx.revert()
    }
  }, [])
  return (
    <div
      ref={progressBarRef}
      className="fixed top-0 left-0 w-full h-[5px] bg-pink-950/60 z-50"
    >
      <div
        ref={progressFillRef}
        className="h-full w-0 bg-[#F472B6] transition-colors duration-300"
        style={{ width: "0%" }}
      />
    </div>
  )
}

export default ProgressBar