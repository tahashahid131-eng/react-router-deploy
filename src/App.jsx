import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header/header'
import Home from './components/home/Home'
import Footer from './components/footer/footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 className='bg-amber-300'>react  </h1>
      <Header />
      <Home/>
      <Footer/>
      
    </>
  )
}

export default App
