import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/lib/motion";

const SESSION_KEY = "getsetai_welcome_intro_seen";

export function DigitalLibraryWelcomeModal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname !== "/" && pathname !== "") return undefined;

    try {
      const seen = sessionStorage.getItem(SESSION_KEY);
      if (seen) return undefined;
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Proceed even if sessionStorage is unavailable
    }

    setVisible(true);

    const dismissTimer = setTimeout(() => {
      setVisible(false);
    }, 2600);

    return () => clearTimeout(dismissTimer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-effect"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)", scale: 1.03 }}
          transition={{ duration: 0.85, ease: EASE.cine }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background/90 backdrop-blur-xl px-6 select-none cursor-pointer"
          role="status"
          aria-live="polite"
        >
          {/* Ambient radial glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE.cine }}
            className="pointer-events-none absolute h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.16)_0%,rgba(157,0,255,0.1)_45%,transparent_72%)] blur-3xl"
          />

          <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
            {/* Subtle top line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE.cine }}
              className="mb-6 h-px w-20 origin-center bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent"
            />

            {/* Main Welcome Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, delay: 0.15, ease: EASE.cine }}
              className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
            >
              Welcome to{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                GetSetAI Innovation
              </span>
            </motion.h2>

            {/* Tagline: Experience the Tech */}
            <motion.p
              initial={{ opacity: 0, y: 16, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.28em" }}
              transition={{ duration: 0.9, delay: 0.45, ease: EASE.cine }}
              className="mt-4 text-xs font-mono uppercase text-muted-foreground sm:text-sm"
            >
              Experience the Tech
            </motion.p>

            {/* Sleek animated progress bar */}
            <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 2.3, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
