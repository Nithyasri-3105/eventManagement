import { useState } from 'react'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Register from './pages/register'
//import './App.css'

function App() {
  

  return (
  <BrowserRouter>
  <Routes>
    <Route path="/register" element={<Register/>}></Route>
  </Routes>
  </BrowserRouter>
  )
}

export default App
