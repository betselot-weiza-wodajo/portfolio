import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SlShareAlt } from "react-icons/sl";

gsap.registerPlugin(ScrollTrigger);

const ProjectsSectionPurpleSafe = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const titleLineRef = useRef(null);
  const triggerRef = useRef(null);
  const horizontalRef = useRef(null);
  const ctxRef = useRef(null);
  const stRef = useRef(null); // store main ScrollTrigger
  const mountedRef = useRef(true);

  const [activeIndex, setActiveIndex] = useState(0);

  const projectImages = [
    { id: 1, title: "Restaurant / Hotels Website", imageSrc: "/images/rest-img.png" },
    { id: 2, title: "Photography Website", imageSrc: "/images/photoweb.png" },
    { id: 3, title: "Gym Website", imageSrc: "/images/gym-img.jpg" },
    { id: 4, title: "Business Website", imageSrc: "/images/nike.png" },
  ];

  useEffect(() => {
    mountedRef.current = true;

    // Run setup only in browser
    if (typeof window === "undefined") return;

    try {
      ctxRef.current = gsap.context(() => {
        // Title reveal
        try {
          gsap.fromTo(
            titleRef.current,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: titleRef.current,
                start: "top 90%",
                toggleActions: "play none none reverse",
              },
            }
          );
        } catch (err) {
          console.error("Title reveal GSAP error:", err);
        }

        // Underline setup
        try {
          if (titleLineRef.current) {
            gsap.set(titleLineRef.current, { width: "0vw", boxShadow: "0 0 0 rgba(0,0,0,0)" });
            gsap.to(titleLineRef.current, {
              width: "100vw",
              boxShadow: "0 0 40px rgba(236,72,153,0.4)",
              duration: 1.2,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: titleRef.current,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            });
          }
        } catch (err) {
          console.error("Underline GSAP error:", err);
        }

        // Section entrance
        try {
          gsap.fromTo(
            triggerRef.current,
            { y: 80, rotationX: 10, opacity: 0 },
            {
              y: 0,
              rotationX: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power2.out",
              delay: 0.08,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );
        } catch (err) {
          console.error("Section entrance GSAP error:", err);
        }

        // Horizontal scroll
        try {
          const container = horizontalRef.current;
          const pinTrigger = triggerRef.current;
          if (!container || !pinTrigger) {
            console.warn("Horizontal container or pinTrigger missing — skipping horizontal setup");
            return;
          }

          const panels = gsap.utils.toArray(".panel", container);
          if (!panels.length) {
            console.warn("No panels found for horizontal scroll");
            return;
          }

          const n = panels.length;

          // main tween
          const horizontalTween = gsap.to(panels, {
            xPercent: -100 * (n - 1),
            ease: "none",
            paused: true,
          });

          const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

          const config = {
            trigger: pinTrigger,
            animation: horizontalTween,
            start: "top top",
            end: () => `+=${(n - 1) * (window.innerWidth || document.documentElement.clientWidth)}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          };

          if (!prefersReduced && n > 1) {
            config.snap = 1 / (n - 1);
          }

          // create ScrollTrigger and store reference
          const st = ScrollTrigger.create(config);
          stRef.current = st;

          // update activeIndex via eventCallback (safe)
          let lastIndex = -1;
          try {
            if (st && typeof st.eventCallback === "function") {
              st.eventCallback("onUpdate", () => {
                try {
                  const progress = st.progress;
                  const idx = Math.round(progress * (n - 1));
                  if (idx !== lastIndex) {
                    lastIndex = idx;
                    if (mountedRef.current) setActiveIndex(idx);
                  }
                } catch {
                  // ignore per-panel errors
                }
              });
            } else if (st && typeof st.onUpdate === "function") {
              // older API fallback
              st.onUpdate(() => {
                try {
                  const progress = st.progress;
                  const idx = Math.round(progress * (n - 1));
                  if (idx !== lastIndex) {
                    lastIndex = idx;
                    if (mountedRef.current) setActiveIndex(idx);
                  }
                } catch {
                  // ignore per-panel errors
                }
              });
            } else {
              console.warn("ScrollTrigger instance does not support eventCallback/onUpdate");
            }
          } catch (err) {
            console.error("Error attaching onUpdate to ScrollTrigger:", err);
          }

          // per-panel small animations
          panels.forEach((panel) => {
            try {
              const image = panel.querySelector(".project-image");
              const imageTitle = panel.querySelector(".project-title");
              if (!image) return;

              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: panel,
                  start: "left center",
                  end: "right center",
                  containerAnimation: horizontalTween,
                  scrub: true,
                },
              });

              tl.fromTo(
                image,
                { scale: 0.96, rotate: -3, opacity: 0.85 },
                { scale: 1, rotate: 0, opacity: 1, duration: 0.6, ease: "power1.out" }
              );

              if (imageTitle) {
                tl.fromTo(
                  imageTitle,
                  { y: 18, opacity: 0.75 },
                  { y: -8, opacity: 1, duration: 0.45, ease: "power1.out" },
                  0.1
                );
              }
            } catch (err) {
              console.error("Per-panel GSAP error:", err);
            }
          });

          ScrollTrigger.refresh();
        } catch (err) {
          console.error("Horizontal setup error:", err);
        }
      }, sectionRef);
    } catch (outerErr) {
      console.error("GSAP context error:", outerErr);
    }

    return () => {
      mountedRef.current = false;
      try {
        if (ctxRef.current) ctxRef.current.revert();
      } catch (e) {
        console.warn("Error reverting GSAP context:", e);
      }
      try {
        if (stRef.current) {
          stRef.current.kill?.();
          stRef.current = null;
        }
      } catch (e) {
        console.warn("Error killing ScrollTrigger ref:", e);
      }
    };
  }, []);

  const goToIndex = (i) => {
    const st = stRef.current;
    if (!st) {
      console.warn("No ScrollTrigger available for navigation");
      return;
    }
    const n = projectImages.length;
    const progress = i / (n - 1 || 1);
    try {
      gsap.to(st, { progress, duration: 0.6, ease: "power2.inOut" });
    } catch (err) {
      console.error("Error animating ScrollTrigger progress:", err);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-20 overflow-hidden"
      style={{
        background:
          "radial-gradient(900px 400px at 10% 10%, rgba(72,10,46,0.95), rgba(24,4,18,0.98) 40%), linear-gradient(180deg,#230317 0%, #3b0729 100%)",
      }}
    >
      {/* Title */}
      <div className="container mx-auto px-4 mb-14 relative z-20">
        <div style={{ position: "relative" }}>
          <h2
            ref={titleRef}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-center mb-3"
            style={{ textShadow: "0 8px 28px rgba(72,6,48,0.7)", position: "relative", zIndex: 30 }}
          >
            My Featured Projects
          </h2>

          {/* Full-viewport underline */}
          <div
            ref={titleLineRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              top: "calc(100% + 10px)",
              height: 6,
              width: "0vw",
              borderRadius: 9999,
              background: "linear-gradient(90deg,#ec4899,#fb7185)",
              boxShadow: "0 0 0 rgba(236,72,153,0)",
              zIndex: 20,
            }}
          />
        </div>
      </div>

      {/* Horizontal scroll */}
      <div ref={triggerRef} className="overflow-hidden relative z-10">
        <div ref={horizontalRef} className="horizontal-section flex">
          {projectImages.map((project) => (
            <div
              key={project.id}
              className="panel relative flex items-center justify-center min-h-[60vh] md:min-h-[72vh] flex-none w-[100vw]"
            >
              <div className="relative w-full h-full flex flex-col items-center justify-center p-6 sm:p-8 md:p-12">
                <img
                  loading="lazy"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="project-image rounded-2xl object-cover will-change-transform"
                  src={project.imageSrc}
                  alt={project.title}
                  style={{
                    width: "68%",
                    maxWidth: 780,
                    height: "auto",
                    boxShadow: "0 16px 48px rgba(8,2,40,0.6)",
                    borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                />

                <div
                  className="project-title inline-flex items-center gap-3 md:text-2xl text-base md:font-semibold mt-6 z-50 cursor-pointer"
                  style={{
                    background: "linear-gradient(90deg, rgba(0,0,0,0.56), rgba(17,6,30,0.36))",
                    padding: "10px 14px",
                    borderRadius: 9999,
                    color: "#fff",
                    backdropFilter: "blur(6px)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <span>{project.title}</span>
                  <SlShareAlt />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress dots */}
      <div className="w-full flex items-center justify-center mt-8" style={{ position: "relative", zIndex: 40 }} aria-hidden="true">
        <div className="flex items-center gap-3">
          {projectImages.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goToIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${i === activeIndex ? "scale-125" : "opacity-50"}`}
              style={{
                background: i === activeIndex ? "linear-gradient(90deg,#ec4899,#fb7185)" : "rgba(255,255,255,0.18)",
                boxShadow: i === activeIndex ? "0 6px 20px rgba(236,72,153,0.28)" : "none",
              }}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSectionPurpleSafe;
