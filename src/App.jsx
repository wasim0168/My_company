// App.jsx (Updated - Footer on all pages)
import React, { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import SplashScreen from './Components/SplashScreen'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
function App() {
  const [loading,setLoading] = useState(true)
  if (loading) {
    return <SplashScreen onFinish={()=>setLoading(false)}/>
  }
  return (
    <BrowserRouter>
   <Navbar/>
   <Footer/>
   </BrowserRouter>
  )
}

export default App