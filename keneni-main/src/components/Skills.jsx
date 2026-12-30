import React, { useEffect, useRef, useState } from "react";

/**
 * SkillsCarouselInteractiveFullScreen.jsx
 *
 * - Fullscreen purple-themed seamless double-row skills carousel (no gaps)
 * - Hovering a card focuses it (so hover acts like focus)
 * - Clicking a card opens a sleeking modal with a description and transition
 * - Pause on hover (for both rows)
 * - JS measures group width to compute animation duration (keeps motion smooth)
 * - Respects prefers-reduced-motion
 *

 */

export default function Skills() {
  const topSkills = [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Framer Motion",
    "Vite",
    "Redux",
    "GraphQL",
  ];

  const bottomSkills = [
    "Figma",
    "UX Design",
    "Node.js",
    "Express",
    "MongoDB",
    "Git",
    "Docker",
    "CI/CD",
  ];

  // short descriptions for modal
  const descriptions = {
    React: "Building component-driven UI and SPA using React. Hooks, state management, and component design.",
    TypeScript: "Type-safe JavaScript. Interfaces, generics, and safer refactors.",
    "Next.js": "SSR / SSG, file-based routing, API routes, and production-ready builds.",
    "Tailwind CSS": "Utility-first CSS for rapid, consistent styling and responsive design.",
    "Framer Motion": "Smooth UI animations and physics-based transitions for modern interactions.",
    Vite: "Fast dev server and optimized build tooling for modern web apps.",
    Redux: "Predictable global state management and middleware-friendly architecture.",
    GraphQL: "Flexible APIs and precise data fetching with GraphQL schema design.",
    Figma: "Design systems, UI mockups, and collaborative prototyping workflows.",
    "UX Design": "User-centered research, wireframes, user flows, and usability testing.",
    "Node.js": "Server-side JavaScript for APIs, serverless functions and runtime logic.",
    Express: "Minimal web framework for REST APIs and middleware-driven services.",
    MongoDB: "Flexible NoSQL database for rapid development and scalable apps.",
    Git: "Version control fundamentals, branching, and collaboration workflows.",
    Docker: "Containerization for reproducible dev and deployment environments.",
    "CI/CD": "Automated testing and deployments using pipelines (GitHub Actions, etc.).",
  };

  // refs to one group each so we can measure widths
  const topGroupRef = useRef(null);
  const bottomGroupRef = useRef(null);

  // track durations (seconds), set dynamically based on width
  const [topDuration, setTopDuration] = useState(20);
  const [bottomDuration, setBottomDuration] = useState(26);

  // modal state
  const [openSkill, setOpenSkill] = useState(null);

  // refs for card elements to focus on hover
  const cardRefs = useRef({}); // key => element

  // compute durations based on measured group width
  useEffect(() => {
    let mounted = true;
    const speedFactor = 95; // pixels per second - adjust to taste
    const recalc = () => {
      if (!mounted) return;
      const topW = topGroupRef.current?.offsetWidth || 0;
      const bottomW = bottomGroupRef.current?.offsetWidth || 0;
      if (topW > 0) setTopDuration(Math.max(8, Math.round(topW / speedFactor)));
      if (bottomW > 0) setBottomDuration(Math.max(8, Math.round(bottomW / speedFactor)));
    };

    recalc();
    let timer = null;
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(recalc, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      mounted = false;
      window.removeEventListener("resize", onResize);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // close modal on escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpenSkill(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Card component
   // Card component (replace your current Card)
  const Card = ({ name, accent, id }) => (
    <button
      ref={(r) => (cardRefs.current[id] = r)}
      type="button"
      onMouseEnter={() => {
        // focus to show hover/focus styles
        const el = cardRefs.current[id];
        if (el && typeof el.focus === "function") el.focus({ preventScroll: true });
      }}
      onMouseLeave={() => {
        // blur on mouse leave so the track animation can resume
        const el = cardRefs.current[id];
        if (el && typeof el.blur === "function") el.blur();
      }}
      onFocus={() => {
        // no-op: keep keyboard focus behavior intact
      }}
      onClick={() => {
        // blur right away (so :focus-within doesn't keep track paused),
        // then open the modal
        const el = cardRefs.current[id];
        if (el && typeof el.blur === "function") el.blur();
        setOpenSkill(name);
      }}
      className="flex-none min-w-[220px] md:min-w-[260px] h-[150px] md:h-[170px] rounded-2xl p-5 mx-4
                 relative overflow-hidden transform-gpu transition-transform duration-300
                 focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-400/50
                 bg-gradient-to-br from-[#3b0a28]/85 via-[#661243]/65 to-[#ec4899]/35
                 border border-pink-200/15 shadow-lg shadow-pink-950/40"
      aria-haspopup="dialog"
      aria-label={`${name} details`}
    >
      <span
        aria-hidden="true"
        className="absolute left-4 top-4 w-3 h-3 rounded-full"
        style={{ background: accent }}
      />
      <div className="relative z-10 flex flex-col h-full justify-center items-start">
        <h3 className="text-white text-lg md:text-xl font-bold tracking-tight">{name}</h3>
        <p className="mt-2 text-sm text-white/70">Proficient • Recent work</p>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 hover:opacity-100"
        style={{
          background:
            "linear-gradient(120deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
          mixBlendMode: "overlay",
        }}
      />
    </button>
  );


  const Group = ({ skills, groupRef }) => (
    <div ref={groupRef} className="inline-flex items-center" style={{ display: "inline-flex" }}>
      {skills.map((s, i) => {
        const accents = [
          "#ff7ce5",
          "#7c4dff",
          "#6fffb0",
          "#ffd86b",
          "#9bd6ff",
          "#ffb86b",
          "#d76bff",
          "#6bffea",
        ];
        const accent = accents[i % accents.length];
        const id = `${s.replace(/\s+/g, "-").toLowerCase()}-${i}`;
        return <Card key={id} name={s} accent={accent} id={id} />;
      })}
    </div>
  );

  return (
    <section
      className="h-screen w-full flex items-center justify-center"
      style={{
        background:
          "radial-gradient(1200px 600px at 10% 10%, rgba(46,6,32,0.95), rgba(18,3,14,0.98) 40%), linear-gradient(180deg,#16010f 0%, #240319 100%)",
      }}
    >
      <div className="w-full max-w-full px-4 sm:px-8">
        <div className="flex flex-col items-center justify-center mb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center">My Skills</h1>
            <p className="mt-2 text-pink-200/75 text-center">Click to Open Details</p>
          </div>
        </div>

        {/* TOP ROW */}
        <div
          className="relative overflow-hidden rounded-3xl mb-8"
          style={{
            padding: "18px",
            width: "100%",
            boxSizing: "border-box",
            background: "linear-gradient(180deg, rgba(236,72,153,0.08), rgba(0,0,0,0.04))",
          }}
        >
          {/* track element has animation; translate -50% moves a full group width */}
          <div
            className="track inline-flex items-center"
            style={{ "--marquee-duration": `${topDuration}s` }}
          >
            <Group skills={topSkills} groupRef={topGroupRef} />
            <Group skills={topSkills} groupRef={null} />
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div
          className="relative overflow-hidden rounded-3xl"
          style={{
            padding: "18px",
            width: "100%",
            boxSizing: "border-box",
            background: "linear-gradient(180deg, rgba(244,114,182,0.06), rgba(0,0,0,0.02))",
          }}
        >
          <div
            className="track track-reverse inline-flex items-center"
            style={{ "--marquee-duration": `${bottomDuration}s` }}
          >
            <Group skills={bottomSkills} groupRef={bottomGroupRef} />
            <Group skills={bottomSkills} groupRef={null} />
          </div>
        </div>
      </div>

      {/* Modal overlay */}
      <div
        aria-hidden={openSkill ? "false" : "true"}
        className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${
          openSkill ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpenSkill(null)}
        />
        <div
          role="dialog"
          aria-modal="true"
          className={`relative z-50 max-w-3xl w-[92%] md:w-2/3 bg-gradient-to-br from-[#300622] via-[#500a36] to-[#831843]
                      border border-pink-300/20 rounded-2xl p-8 shadow-2xl transform transition-all duration-300
                      ${openSkill ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">{openSkill}</h2>
              <p className="mt-3 text-white/80">{descriptions[openSkill] || "No description."}</p>
            </div>
            <div>
              <button
                onClick={() => setOpenSkill(null)}
                className="ml-4 inline-flex items-center justify-center px-3 py-2 rounded-md bg-white/6 hover:bg-white/10 text-white transition"
                aria-label="Close details"
              >
                Close
              </button>
            </div>
          </div>

          {/* optional extra details area */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-white/80">
            <div>
              <h4 className="font-semibold text-white">Why I use it</h4>
              <p className="mt-2 text-sm">
                Example benefits, typical use-cases, and how I use this skill in real projects.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white">Recent project</h4>
              <p className="mt-2 text-sm">
                Short example: A project name or link that highlights the skill in a real app.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Styles (keyframes + behavior) */}
      <style>{`
        @keyframes marquee-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .track {
          display: inline-flex;
          gap: 0;
          align-items: center;
          will-change: transform;
          animation: marquee-left linear infinite;
          animation-duration: var(--marquee-duration, 20s);
        }

        .track-reverse {
          display: inline-flex;
          gap: 0;
          align-items: center;
          will-change: transform;
          animation: marquee-right linear infinite;
          animation-duration: var(--marquee-duration, 26s);
        }

        /* Pause animation when hovering the container or focusing */
        .relative:hover .track,
        .relative:hover .track-reverse,
        .track:focus-within,
        .track-reverse:focus-within {
          animation-play-state: paused;
        }

        /* modal transitions */
        .scale-95 {
          transform: scale(0.95);
        }

        @media (prefers-reduced-motion: reduce) {
          .track,
          .track-reverse {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
