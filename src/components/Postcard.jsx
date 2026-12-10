import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Postcard({
  onOpen,
  onClose,
  eyebrow = "A LITTLE NOTE",
  headlineLines = ["You are doing better", "than you think."],
  subtext = "And just in case you forgot today — someone believes in you. ♥",
}) {
  const [stage, setStage] = useState("closed");
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const handleOpen = () => {
    if (stage !== "closed") return;

    clearTimers();
    setStage("opening");
    onOpen?.();

    // Flip first, then unfold
    const unfoldTimer = window.setTimeout(() => {
      setStage("unfolding");
    }, 1050);

    // Finally reveal the message
    const revealTimer = window.setTimeout(() => {
      setStage("revealed");
    }, 1850);

    timersRef.current.push(unfoldTimer, revealTimer);
  };

  const handleClose = () => {
    if (stage !== "revealed") return;

    clearTimers();
    setStage("closed");
    onClose?.();
  };

  const isOpen = stage !== "closed";
  const isUnfolding = stage === "unfolding";
  const isRevealed = stage === "revealed";

  return (
    <div
      className="relative w-full max-w-md"
      style={{
        perspective: "1600px",
      }}
    >
      {/* =====================================================
          POSTCARD / LETTER CONTAINER
      ====================================================== */}

      <motion.div
        className="relative w-full"
        animate={{
          rotateY: isOpen ? 180 : 0,
          y: isOpen ? 0 : [0, -6, 0],
        }}
        transition={{
          rotateY: {
            duration: 1.15,
            ease: [0.22, 1, 0.36, 1],
          },
          y: {
            duration: 4,
            repeat: isOpen ? 0 : Infinity,
            ease: "easeInOut",
          },
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* =================================================
            FRONT — POSTCARD
        ================================================= */}

        <motion.div
          aria-hidden={isOpen}
          className={`
            relative
            min-h-[300px]
            sm:min-h-[320px]
            sm:aspect-[1.45/1]
            w-full
            overflow-hidden
            rounded-sm
            border
            border-[#d6c7a8]/40
            bg-[#e8dcc3]
            p-5
            sm:p-6
            shadow-2xl
            ${isOpen ? "pointer-events-none" : "pointer-events-auto"}
          `}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* Paper texture */}
          <PaperTexture />

          <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-between gap-4">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <p className="font-serif text-xs tracking-[0.35em] text-[#5d4b38]">
                  POSTMARKED
                </p>

                <h2 className="mt-2 font-serif text-3xl italic text-[#33281d]">
                  With Love
                </h2>
              </div>

              <div
                aria-hidden="true"
                className="
                  flex
                  h-16
                  w-14
                  flex-col
                  items-center
                  justify-center
                  border
                  border-[#795f42]/50
                  bg-[#d8c5a2]
                  text-[#5d4b38]
                "
              >
                <span className="text-xl">♥</span>

                <span className="mt-1 text-[8px] tracking-widest">
                  SPECIAL
                </span>
              </div>
            </div>

            {/* Center */}
            <div className="text-center">
              <p className="font-serif text-lg italic text-[#554532]">
                A little reminder
              </p>

              <div className="mx-auto mt-3 h-px w-24 bg-[#795f42]/40" />

              <p className="mt-3 text-xs tracking-[0.25em] text-[#795f42]">
                OPEN WHEN YOU&apos;RE READY
              </p>
            </div>

            {/* Bottom */}
            <div className="flex items-end justify-between gap-4">
              <p className="font-serif text-sm italic text-[#5d4b38]">
                Somewhere between
                <br />
                the stars &amp; you ✦
              </p>

              <button
                type="button"
                onClick={handleOpen}
                tabIndex={isOpen ? -1 : 0}
                aria-expanded={isOpen}
                className="
                  shrink-0
                  cursor-pointer
                  rounded-full
                  border
                  border-[#795f42]/40
                  px-4
                  py-2
                  text-xs
                  tracking-widest
                  text-[#554532]
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:bg-[#795f42]/10
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#795f42]/60
                "
              >
                OPEN ✦
              </button>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            BACK — LETTER
            Keep rotateY: 180 in Motion transform props so
            scale animations never overwrite it.
        ================================================= */}

        <motion.div
          aria-hidden={!isOpen}
          className={`
            absolute
            inset-0
            flex
            flex-col
            items-center
            justify-center
            overflow-hidden
            rounded-sm
            border
            border-[#d6c7a8]/40
            bg-[#eee3ca]
            shadow-2xl
            ${isOpen ? "pointer-events-auto" : "pointer-events-none"}
          `}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transformOrigin: "center",
          }}
          initial={{
            rotateY: 180,
            scale: 1,
          }}
          animate={{
            rotateY: 180,
            scale: isUnfolding || isRevealed ? 1.04 : 1,
          }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <PaperTexture />

          {/* ===============================================
              LETTER PAPER
          =============================================== */}

          <motion.div
            className="
              relative
              z-10
              h-full
              w-full
              origin-top
              bg-[#f4ead5]
            "
            initial={{
              scaleY: 0,
              opacity: 0,
            }}
            animate={{
              scaleY: isUnfolding || isRevealed ? 1 : 0,
              opacity: isUnfolding || isRevealed ? 1 : 0,
            }}
            transition={{
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Letter folds */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#795f42]/10" />

            <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#795f42]/5" />

            {/* Message */}
            <AnimatePresence>
              {isRevealed && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                  }}
                  transition={{
                    duration: 0.85,
                    ease: "easeOut",
                  }}
                  className="
                    flex
                    h-full
                    flex-col
                    items-center
                    justify-center
                    px-6
                    py-6
                    sm:px-8
                    text-center
                  "
                >
                  <p className="mb-3 sm:mb-4 text-[10px] tracking-[0.4em] text-[#795f42]">
                    {eyebrow}
                  </p>

                  <div className="mb-4 sm:mb-5 h-px w-12 bg-[#795f42]/40" />

                  {/* Dynamic message area */}
                  <p
                    className="
                      max-w-xs
                      font-serif
                      text-xl
                      sm:text-2xl
                      leading-relaxed
                      text-[#33281d]
                    "
                  >
                    {headlineLines[0]}
                    <br />
                    {headlineLines[1]}
                  </p>

                  <p
                    className="
                      mt-4
                      sm:mt-5
                      max-w-xs
                      font-serif
                      text-sm
                      sm:text-base
                      italic
                      leading-relaxed
                      text-[#5d4b38]
                    "
                  >
                    {subtext}
                  </p>

                  <div className="mt-5 flex items-center gap-4">
                    <span aria-hidden="true" className="text-base text-[#795f42]">
                      ✦
                    </span>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="
                        cursor-pointer
                        rounded-full
                        border
                        border-[#795f42]/35
                        px-3.5
                        py-1
                        text-[10px]
                        tracking-[0.25em]
                        text-[#5d4b38]
                        transition-all
                        duration-200
                        hover:bg-[#795f42]/10
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#795f42]/60
                      "
                    >
                      CLOSE
                    </button>
                    <span aria-hidden="true" className="text-base text-[#795f42]">
                      ✦
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Ground shadow */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-10
          left-1/2
          h-6
          w-3/4
          -translate-x-1/2
          rounded-full
          bg-black/30
          blur-xl
        "
        animate={{
          scale: isOpen ? 0.8 : [1, 0.92, 1],
          opacity: isOpen ? 0.12 : [0.25, 0.18, 0.25],
        }}
        transition={{
          duration: 4,
          repeat: isOpen ? 0 : Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

/* =========================================================
   PAPER TEXTURE
========================================================= */

function PaperTexture() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        z-20
        opacity-20
        mix-blend-multiply
      "
      style={{
        backgroundImage:
          "radial-gradient(#6b5b45 0.6px, transparent 0.6px)",
        backgroundSize: "5px 5px",
      }}
    />
  );
}
