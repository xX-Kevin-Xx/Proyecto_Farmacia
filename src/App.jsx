import React from 'react'
import Header from './components/Header.jsx'
import Productos from './components/Productos'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Header />
      <Productos />
      <Footer />
    </div>
    
  )
}

export default App