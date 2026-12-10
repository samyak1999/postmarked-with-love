import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Postcard({ onOpen }) {
  const [stage, setStage] = useState("closed");

  useEffect(() => {
    console.log(`[Postcard] stage: ${stage}, open: ${stage !== "closed"}`);
  }, [stage]);

  const handleOpen = () => {
    if (stage !== "closed") return;

    setStage("opening");
    onOpen?.();

    // Flip first, then unfold
    setTimeout(() => {
      setStage("unfolding");
    }, 1200);

    // Finally reveal the message
    setTimeout(() => {
      setStage("revealed");
    }, 2200);
  };

  const isOpen = stage !== "closed";
  const isUnfolding = stage === "unfolding";
  const isRevealed = stage === "revealed";

  return (
    <div
      className="relative mx-auto w-full max-w-3xl transform-gpu px-4 sm:px-6"
      animate={{
        rotateY: isOpen ? 180 : 0,
        y: isOpen ? 0 : [0, -6, 0]

      }}
      transition={{
        rotateY: {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        },
        y: {
          duration: 4,
          repeat: isOpen ? 0 : Infinity,
          ease: "easeInOut",
        },
        opacity: {
          duration: 1,
          ease: "easeInOut",
        }
      }}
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
            duration: 1.2,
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
          WebkitTransformStyle: "preserve-3d",
        }}
      >
        {/* =================================================
            FRONT — POSTCARD
        ================================================= */}

        <motion.div
          className="
            relative z-10
            aspect-[1.45/1]
            w-full
            overflow-hidden
            rounded-sm
            border
            border-[#d6c7a8]/40
            bg-[#e8dcc3]
            p-6
            shadow-2xl
          "
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          {/* Paper texture */}
          <PaperTexture />

          <div className="relative z-10 flex h-full flex-col justify-between">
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
                OPEN WHEN YOU'RE READY
              </p>
            </div>

            {/* Bottom */}
            <div className="flex items-end justify-between gap-4">
              <p className="font-serif text-sm italic text-[#5d4b38]">
                Somewhere between
                <br />
                the stars & you ✦
              </p>

              <button
                type="button"
                onClick={handleOpen}
                className="
                  relative z-30
                  shrink-0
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
                  cursor-pointer
                "
              >
                OPEN ✦
              </button>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            BACK — LETTER
        ================================================= */}

        <motion.div
          className="
            absolute z-10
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
          "
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            pointerEvents: isOpen ? "auto" : "none",
          }}
          animate={{
            scaleX: isUnfolding || isRevealed ? 1.08 : 1,
            scaleY: isUnfolding || isRevealed ? 1.22 : 1,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <PaperTexture />

          {/* ===============================================
              LETTER PAPER
          =============================================== */}

          <motion.div
            className="
              relative z-10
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
              duration: 0.8,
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
                    y: 25,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.9,
                    ease: "easeOut",
                  }}
                  className="
                    flex
                    h-full
                    flex-col
                    items-center
                    justify-center
                    px-8
                    text-center
                  "
                >
                  <p className="mb-5 text-[10px] tracking-[0.4em] text-[#795f42]">
                    A LITTLE NOTE
                  </p>

                  <div className="mb-6 h-px w-12 bg-[#795f42]/40" />

                  {/* Dynamic message area */}
                  <p
                    className="
                      max-w-xs
                      font-serif
                      text-2xl
                      leading-relaxed
                      text-[#33281d]
                    "
                  >
                    You are doing better
                    <br />
                    than you think.
                  </p>

                  <p
                    className="
                      mt-6
                      max-w-xs
                      font-serif
                      text-base
                      italic
                      leading-relaxed
                      text-[#5d4b38]
                    "
                  >
                    And just in case you forgot today —
                    someone believes in you. ♥
                  </p>

                  <div className="mt-7 text-lg text-[#795f42]">
                    ✦
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Ground shadow */}
      <motion.div
        className="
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
      className="
        pointer-events-none
        absolute
        inset-0
        z-0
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