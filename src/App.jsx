// App.jsx (Updated - Footer on all pages)
import React, { useState } from 'react'
import { BrowserRouter, Route } from 'react-router-dom'
import SplashScreen from './Components/SplashScreen'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { Routes } from 'react-router-dom'
import Home from './Pages/Home'
function App() {
  const [loading, setLoading] = useState(true)
  if (loading) {
    return <SplashScreen onFinish={() => setLoading(false)} />
  }
  return (
    <BrowserRouter>
      
        
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
          </Routes>
        
        <Footer />
      
    </BrowserRouter>
  )
}

export default App