import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './Login'
import Registration from './Registration'
import { BrowserRouter, Router, Route, Routes } from 'react-router-dom';
import Home from './Home'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Registration />}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App
