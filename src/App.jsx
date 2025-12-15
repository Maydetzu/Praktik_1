import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <img src={reactLogo} className="logo react" alt="React logo" />
      <h1>Saya adalah M. Rizki Alfahri</h1>
      <h3>NIM (4233550018)</h3>
      <h3>Umur masih 20 Tahun </h3>
      <img src={viteLogo} classname="logo" alt="Vite logo" />
    </>
  )
}

export default App
