import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trustedby from './components/Trustedby'
import Services from './components/Services'
import Ourwork from './components/Ourwork'
import Teams from './components/Teams'
import Contact from './components/Contact'
import {Toaster} from "react-hot-toast"
import Footer from './components/Footer'

function App() {
const [theme ,setTheme]=useState(localStorage.getItem("theme")?localStorage.getItem("theme"):"theme")

  return (
  <div className='dark:bg-black relative '>
    <Toaster />
  <Navbar theme={theme} setTheme={setTheme} />
  <Hero />
  <Trustedby />
  <Services />
  <Ourwork />
  <Teams />
  <Contact />
  <Footer theme={theme}/>
  </div>
   
  )
}

export default App
