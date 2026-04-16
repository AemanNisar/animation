"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import moon from "../../public/Images/moon.png";

export default function Home() {
    const [showFirst, setShowFirst] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => {
        setShowFirst(false); // Hide first content after 3s
      }, 3000);
      return () => clearTimeout(timer);
    }, []);
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:px-20 font-lobster  from-black to-[#2d2d2d] bg-gradient-to-b">
      <section className="w-full h-screen flex items-center justify-center relative ">
        {/* Flex layout instead of grid */}
        <AnimatePresence mode="wait">
          {showFirst?<motion.div key={'portfolio'} className="flex flex-row items-center justify-center gap-6 sm:gap-12">
            {/* Left Part: "Portf" from Top */}
            <motion.h1
              className="text-5xl sm:text-6xl md:text-8xl font-bold text-green-400 tracking-widest text-glow-green   "
              key="left-text"
              initial={{ y: "-100vh", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100vh", opacity: 0 }}
              transition={{
                duration: 1.5,
                type: "spring",
                stiffness: 70,
                damping: 10,
              }}
            >
              Portf
            </motion.h1>

            {/* Moon from Bottom */}
            <motion.div
              key="moon"
              className="flex items-center justify-center"
              initial={{ y: "100vh", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100vh", opacity: 0 }}
              transition={{
                duration: 1.5,
                type: "spring",
                stiffness: 70,
                damping: 10,
              }}
            >
              <Image
                src={moon}
                alt="moon"
                width={160}
                height={160}
                className="mx-auto"
              />
            </motion.div>

            {/* Right Part: "lio" from Top */}
            <motion.h1
              key="right-text"
              className="text-5xl sm:text-6xl md:text-8xl font-bold text-green-400 tracking-widest text-glow-green"
              initial={{ y: "-100vh", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100vh", opacity: 0 }}
              transition={{
                duration: 1.5,
                type: "spring",
                stiffness: 70,
                damping: 10,
              }}
            >
              lio
            </motion.h1>
          </motion.div>:<motion.div key={'hero-section'} className="text-8xl text-blue-600">Other content</motion.div>}
        </AnimatePresence>
      </section>
    </div>
  );
}
