import React from 'react';
import { useState } from 'react'
import { replace,Routes,Route,useLocation } from "react-router-dom";
import { motion } from 'framer-motion';
import './App.css'
import Home from './pages/Home';
import Research from './pages/Research'
import Tools from './pages/Tools'
import Publications from './pages/Publications'
import Teaching from './pages/Teaching'
import Contact from './pages/Contact'
import Navbar from './components/Navbar';


function App() {
  

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity:1,y:0}}
      transition={{ duration: 0.5 }}
      className=' min-h-screen'
    >
      <Navbar/>
      <Routes location={location}>
        <Route path='/' element={<Home />} />
        <Route path='/research' element={<Research/>}/>
        <Route path='/publications' element={<Publications/>}/>
        <Route path='/teaching' element={<Teaching/>}/>
        <Route path='/tools' element={<Tools/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
   </motion.div>
  );
}

export default App
