import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Home from './routes/Home.jsx'
import Login from './routes/Login.jsx'
import MainPg from './routes/MainPg.jsx'
import Header from './layouts/Header.jsx'
import './App.css'

function App() {
  const location = useLocation();
  const hideHeader = location.pathname ==="/" ;
  return (
    <>
      {!hideHeader && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/main" element={<MainPg />} />
      </Routes>
    </>
  )
}

export default App
