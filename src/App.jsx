import React from 'react'
import { Routes, Route} from 'react-router-dom'
import Header from './Header'
import Spec_generator from './Spec_generator'
import Chatbot from './Chatbot'


function App() {
  return (
    <div>
       

     <Header/>

     
     <Routes>
      <Route path='/' element={<Spec_generator/>}/>
      <Route path='/chatbot' element={<Chatbot/>}/>
     </Routes>



    </div>
  )
}

export default App
