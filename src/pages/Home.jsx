import React from 'react'
import { motion } from 'framer-motion';
import { BlockMath } from 'react-katex';
import profile from '../assest/premium_photo-1689568126014-06fea9d5d341.avif'

function Home() {
  return (
    <section className="bg-[#f8f4ed] min-h-screen px-8 lg:px-20 py-16">
      {/* Upper part  */}
      <div className=" max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2   gap-16 items-center">
        {/* left side  */}
        <div className=" ">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:text-6xl  text-5xl font-serif mb-6 text-[#6b1e2b] "
          >
            Dr. Eleanor Hartfield
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className=" text-2xl mb-6 text-gray-700"
          >
            Professor of Mathematical Physics, Stanford University
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className=" text-xl font-serif mb-6 text-gray-500 leading-relaxed"
          >
            My work explores the intersection of differential geometry and
            quantum field theory, seeking elegant mathematical structures that
            illuminate the fundamental nature of physical phenomena.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className=" px-6 py-3 text-[#6b1e2b] border border-[#6b1e2b] rounded-lg font-medium hover:bg-[#6b1e2b] hover:text-gray-200 transition duration-300 "
          >
            View Curriculum Vitee
          </motion.button>
        </div>
        {/* Right side  */}
        <div className=" ">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1], // smooth elegant easing
            }}
            whileHover={{
              y: -8,
              transition: { duration: 0.3 },
            }}
            className=" bg-white rounded-xl shadow-2xl p-10"
          >
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.02 }}
              src={profile}
              alt=""
              className=" rounded-lg mx-auto"
            />
          </motion.div>
        </div>
      </div>

      {/* Middel part */}
      <h1 className=" lg:text-6xl text-2xl font-serif mt-6 mb-4 text-[#6b1e2b] text-center">
        Featured Highlights
      </h1>
      <div className=" max-w-7xl max-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* left div */}

        <div className=" mx-auto  text-start bg-white px-6 py-3 roundeed-lg shadow-2xl">
          <h3 className="text-[#6b1e2b] font-sans  text-md ">
            LATEST PUBLICATION
          </h3>
          <h1 className="text-gray-700 text-xl lg:text-2xl font-serif p-2">
            Geometric Phases in Non-Abelian Gauge Theories
          </h1>
          <p className=" text-lg text-gray-500 p-2">
            Published in Physical Review Letters, this work establishes a novel
            framework for understanding topological invariants in quantum
            chromodynamics through the lens of differential geometry.
          </p>
          <p className=" text-gray-400 p-3">
            Hartfield, E., et al. (2025). Phys. Rev. Lett. 134, 081601
          </p>

          <p className="text-[#6b1e2b] font-bold p-3">Read Paper →</p>
        </div>

        {/* right div */}
        <div className=" mx-auto  text-start bg-white px-6 py-3 roundeed-lg shadow-2xl">
          <h3 className="text-[#6b1e2b] font-sans  text-md ">
            CURRENT RESEARCH
          </h3>
          <h1 className="text-gray-700 text-xl lg:text-2xl font-serif p-1">
            Quantum Gravity on Riemannian Manifolds
          </h1>
          <p className=" text-lg text-gray-500 p-2">
            NSF-funded investigation into the behavior of quantum fields on
            curved spacetimes, with applications to early universe cosmology and
            black hole thermodynamics. Collaborative work with colleagues at
            CERN and Perimeter Institute.
          </p>
          <p className=" text-gray-400 p-3">
            Funding: National Science Foundation (2024-2027)
          </p>

          <p className="text-[#6b1e2b] font-bold p-3">Read Paper →</p>
        </div>
      </div>
    </section>
  );
}

export default Home