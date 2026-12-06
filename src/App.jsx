// App.jsx (Updated - Footer on all pages)
import React from 'react'
import Navbar from './Components/Navbar'
import { BrowserRouter, Routes, Route, Router } from 'react-router-dom'
import Home from './Pages/Home'
import Service from './Pages/Service'
import Footer from './Components/Footer'
import About from './Pages/About'
import CareersPage from './Pages/Carrer'
import Contact from './Pages/Contact'
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        {/* Navbar appears on all pages */}
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Home Page Route */}
            <Route path="/" element={<Home />} />

            {/* Other Pages */}
            <Route path="/services" element={<Service />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path='contact' element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App