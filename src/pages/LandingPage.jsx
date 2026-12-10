import { useState } from "react";
import { motion } from "motion/react";
import AmbientBackground from "../components/AmbientBackground";
import Postcard from "../components/Postcard";

export default function LandingPage() {
  const [hasOpened, setHasOpened] = useState(false);

  const handleOpen = () => {
    setHasOpened(true);
  };

  const handleClose = () => {
    setHasOpened(false);
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden text-white">
      <AmbientBackground />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{
            opacity: hasOpened ? 0.35 : 1,
            y: 0,
          }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-indigo-200/70">
            Someone left something for you
          </p>

          <h1 className="font-serif text-5xl font-light tracking-tight md:text-6xl">
            A little note
            <br />
            <span className="italic text-indigo-200">for you</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/60">
            Take a moment. There is something here{" "}
            <br className="hidden sm:block" />
            waiting just for you.
          </p>
        </motion.div>

        {/* Postcard */}
        <Postcard onOpen={handleOpen} onClose={handleClose} />

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{
            opacity: hasOpened ? 0.15 : 1,
          }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-xs tracking-[0.3em] text-white/30"
        >
          MADE ESPECIALLY FOR YOU
        </motion.p>
      </div>
    </main>
  );
}
