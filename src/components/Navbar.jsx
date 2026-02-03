import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
import { IoIosMenu } from "react-icons/io";
import { motion,AnimatePresence } from 'framer-motion';

function Navbar() {
    const [open,setOpen]=useState(false)
    const link = [
      { name: "Home", path: "/" },
      { name: "Research", path: "/research" },
        { name: "Publications", path: "/publications" },
      
        { name: "Teaching", path: "/teaching" },
        { name: "Tools", path: "/tools" },
      {name:"Contact",path:"/contact"},
    ];
  return (
    <header className=" sticky top-0 z-50  bg-white shadow-sm border-b  border-gray-600">
      <div className=" max-7xl mx-auto px-6 py-4 flex  justify-between  items-center">
        {/* logo */}
        <NavLink
          to="/"
          className=" text-2xl font-serif text-[#6b1e2b] font-semibold"
        >
          DR.Your Name
        </NavLink>
        {/* Desktop view  */}
        <nav className=" hidden md:flex gap-8 text-sm font-medium">
          {link.map((links) => {
            return (
              <NavLink
                key={links.name}
                to={links.path}
                className={({ isAvtive }) => `
                              relative transition duration-300
                              before:content-[' ']
                              before:absolute
                              before:left-0
                              before:-bottom-1
                              bofore:h-[2px]
                              before:bg-[#6b1e2b]
                              before:transition-all
                              beefore:duration-300
                           ${isAvtive ? "text-[#6b1e24] before:w-full" : "text-grayy-700 hover:text-[#6b1e2b]  hover:before:w-full "}
                              `}
              >
                {links.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Hamburger Button */}
        <div className=' md:hidden'>
          <button onClick={()=>setOpen(!open)} className=' flex flex-col gap-1.5'>
            <IoIosMenu />
          </button>
        </div>
          </div>
          
          {/* Mobile Menu */}
          <AnimatePresence>
              {
                  open && (
                      <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className=' md:hidden bg-white border-t border-gray-200'
                      >
                          <div className=' flex flex-col px-6 py-4 gap-4'>
                              {
                                  link.map((links) => {
                                      return (
                                          <NavLink
                                              key={links.name}
                                              to={links.path}
                                              onClick={() => setOpen(false)}
                                              className="text-gray-700 hover:text-[#6b1e2b] transition"
                                          >
                                              {links.name}
                                              
                                          </NavLink>
                                      )
                                  })
                              }
                              
                          </div>
                          
                      </motion.div>
                  )
              }
          </AnimatePresence>
    </header>
  );
}

export default Navbar