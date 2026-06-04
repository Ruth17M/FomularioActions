import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import RegistrationForm from './components/RegistroFormulario'

function App() {
  const [count, setCount] = useState(0)

  return (

    <RegistrationForm />

  )
}

export default App
