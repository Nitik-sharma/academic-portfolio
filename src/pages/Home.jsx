import React from 'react'
import { motion } from 'framer-motion';
import { BlockMath } from 'react-katex';

function Home() {
  return (
    <section className=" relative min-h-screen flex flex-col justify-center px-6 md:px-16 bg-[#f8f4ed]">
      <div className=" max-w-6xl mx-auto w-full">
        {/* 
        Hero Grid
        */}

        <div className=" grid md:grid-cols-2 gap-12 items-center">
          {/* left Side -Identity */}

          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className=" text-4xl md:text-6xl text-[#6b1e2b] font-serif text-burgundy leading-tight"
            >
              Your Name
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className=" mt-4 text-lg text-gray-600"
            >
              Assistant Professor of Computational Mathematics <br />
              University of Excellence
            </motion.p>

            {/* Research Philosophy  */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className=" mt-8 text-base leading-relaxed text-charcoal max-w-xl"
            >
              My research explores the deep interplay between analytical rigor
              and computational validation. I focus on developing mathematically
              grounded frameworks that bridge theory and large-scale numerical
              systems.
            </motion.p>

            <motion.a
              href=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className=" inline-block mt-8 px-6 py-3 border border-burgundy text-burgundy hover:bg-burgundy hover:text-white transition duration-300"
            >
              view Curriculum
            </motion.a>
          </div>
        </div>
        {/* Right  */}
        {/* RIGHT SIDE — EQUATION CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-10 rounded-xl shadow-lg border border-gray-200"
        >
          <BlockMath math="\frac{\partial u}{\partial t} = \nabla \cdot (D \nabla u) + f(u)" />
        </motion.div>
      </div>

      {/* FEATURED SECTION */}
      <div className="mt-24 grid md:grid-cols-2 gap-10">
        <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-xl font-serif text-[#6b1e2b]">
            Latest Publication
          </h3>
          <p className="mt-3 text-sm text-gray-600">
            Spectral Analysis of Nonlinear Diffusion Operators (2025)
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-xl font-serif text-[#6b1e2b]">
            Current Research Project
          </h3>
          <p className="mt-3 text-sm text-gray-600">
            Stability analysis in high-dimensional nonlinear systems.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 text-sm animate-bounce">
          ↓ Scroll to Explore
        </div>
      </div>
    </section>
  );
}

export default Home