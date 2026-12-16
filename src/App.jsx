// App.jsx (Updated - Footer on all pages)
import React, { useState } from 'react'
import { BrowserRouter, Route } from 'react-router-dom'
import SplashScreen from './Components/SplashScreen'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Service from './Pages/Service'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Careers from './Pages/Carrer'
function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <SplashScreen onFinish={() => setLoading(false)} />}
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
           <Route path="/services" element={<Service />} />
           <Route path="/contact" element={<Contact />} />
           <Route path="/about" element={<About />} />
           <Route path="/careers" element={<Careers />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}
export default App