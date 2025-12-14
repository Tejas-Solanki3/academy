import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route , Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Teachers from './components/teachers.jsx';
// import Navbar from './components/navbar.jsx';
// import Footer from './components/footer.jsx';
// import Hero from './components/hero.jsx';
// import Landing from './components/landing.jsx';



function App() {

   /*{Navigation}*/
   return (
    <div>
   <nav>
     <Link to ="/">Home</Link>
    <Link to ="/about">About</Link>
    <Link to ="/contact">Contact</Link>
   </nav>

   

   
    
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    </Routes>
    </div>
    

)}


export default App