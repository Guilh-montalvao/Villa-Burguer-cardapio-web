"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function Intro() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduce) {
      setShow(false);
      return;
    }
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setShow(false), 1550);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShow(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [reduce, show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          aria-hidden="true"
          onClick={() => setShow(false)}
          initial={{ y: 0 }}
          exit={{
            y: "-108%",
            transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="introPieces">
            <motion.img
              className="introPiece introP0"
              src="/bravo.webp"
              alt=""
              initial={{ opacity: 0, x: -75, y: -30, rotate: -18, scale: 0.72 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: -9, scale: 1 }}
              transition={{
                delay: 0.16,
                type: "spring",
                stiffness: 185,
                damping: 16,
              }}
            />
            <motion.img
              className="introPiece introP1"
              src="/na-pedra.webp"
              alt=""
              initial={{ opacity: 0, x: 75, y: -30, rotate: 16, scale: 0.72 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 8, scale: 1 }}
              transition={{
                delay: 0.22,
                type: "spring",
                stiffness: 185,
                damping: 16,
              }}
            />
            <motion.img
              className="introPiece introP2"
              src="/villa-kids.webp"
              alt=""
              initial={{ opacity: 0, x: -70, y: 45, rotate: -14, scale: 0.72 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: -6, scale: 1 }}
              transition={{
                delay: 0.28,
                type: "spring",
                stiffness: 185,
                damping: 16,
              }}
            />
            <motion.img
              className="introPiece introP3"
              src="/petit-gateau.webp"
              alt=""
              initial={{ opacity: 0, x: 70, y: 45, rotate: 16, scale: 0.72 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 7, scale: 1 }}
              transition={{
                delay: 0.34,
                type: "spring",
                stiffness: 185,
                damping: 16,
              }}
            />
          </div>

          <motion.div
            className="introInner"
            exit={{
              y: -36,
              opacity: 0,
              transition: { duration: 0.24, ease: "easeIn" },
            }}
          >
            <div className="introStampWrap">
              <motion.svg
                className="introDoodle"
                viewBox="0 0 70 70"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ opacity: 0, scale: 0.4, rotate: -35 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{
                  delay: 0.24,
                  type: "spring",
                  stiffness: 260,
                  damping: 14,
                }}
              >
                <path d="M61 32L54 5M41 43L18 19M31 59L4 55" />
              </motion.svg>

              <motion.img
                className="introMark"
                src="/villa-preta.png"
                width={320}
                height={307}
                alt=""
                fetchPriority="high"
                initial={{ opacity: 0, scale: 1.48, rotate: -14 }}
                animate={{ opacity: 1, scale: 1, rotate: -4 }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 17,
                }}
              />
            </div>

            <div className="introWordMask">
              <motion.div
                className="introWord"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  delay: 0.16,
                  duration: 0.46,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                VILLA BURGUER<span>.</span>
              </motion.div>
            </div>

            <motion.svg
              className="introSwipe"
              viewBox="0 0 260 22"
              fill="none"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M6 15Q112 2 254 11"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  delay: 0.34,
                  duration: 0.52,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </motion.svg>

            <motion.p
              className="introHand"
              initial={{ opacity: 0, y: 12, rotate: -7 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ delay: 0.42, duration: 0.38 }}
            >
              Montalvânia, MG
            </motion.p>
          </motion.div>

          <span className="introLip" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
