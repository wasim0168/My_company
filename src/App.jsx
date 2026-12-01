// App.jsx (Updated - Footer on all pages)
import React from 'react'
import Navbar from './Components/Navbar'
import {BrowserRouter,Routes,Route,Router} from 'react-router-dom'
import Home from './Pages/Home'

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
            

          </Routes>
        </main>
        </div>
    </BrowserRouter>
  )
}

export default App