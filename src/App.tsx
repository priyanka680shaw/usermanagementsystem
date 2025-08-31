import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Loaderr from './Loader'

// importing the compponents
import Home from './components/Home'
import Users from './pages/Users'

function App() {
  const [count, setCount] = useState(0)

  return (
  <>
      <Home/>
      <Users/>
      <Loaderr/>
  </>
  )
}

export default App
