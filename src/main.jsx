
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import Landing from './components/landing.jsx'
import Navbar from './components/navbar.jsx'
import Hero from './components/hero.jsx'
import Teachers from './components/teachers.jsx'
import { BrowserRouter } from 'react-router-dom';




createRoot(document.getElementById('root')).render(
   <BrowserRouter>
    <App />
    <Landing />
    <Navbar />
    {/* <Profile /> */}
    {/* <Settings /> */}

    <Hero />
    <Teachers />
  </BrowserRouter>
)
