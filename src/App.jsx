import React from 'react'
import axios from 'axios'
import { Routes, Route } from 'react-router-dom'
import Header from './Header'
import Spec_generator from './Spec_generator'
import Chatbot from './Chatbot'
import Hardware from './Pages/Hardware'
import Prebuiltpc from './Pages/Prebuiltpc'
import Cart from './Pages/Cart'
import Register from './Pages/Register'
import Login from './Pages/Login'



function App() {

  

  return (
    <div>
      

      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/register' element={<Register />} />
        <Route path='/specgenerator' element={<Spec_generator />} />
        <Route path='/chatbot' element={<Chatbot />} />
        <Route path='/components' element={<Hardware />} />
        <Route path='/prebuilt' element={<Prebuiltpc />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>




      





    </div>
  )
}

export default App