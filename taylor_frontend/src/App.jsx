import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './routes/Home.jsx'
import Login from './routes/Login.jsx'
import MainPg from './routes/MainPg.jsx'

import './App.css'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/main" element={<MainPg />} />
    </Routes>
  )
}

export default App
