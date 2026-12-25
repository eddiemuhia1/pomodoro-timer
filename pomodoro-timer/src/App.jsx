import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex flex-col gap-6 items-center justify-center text-white bg-slate-900">
     <h1 className="font-semibold text-2xl">Focus session</h1>
     <p className="text-8xl font-bold tracking-tight">25:00</p>
     <button className="rounded-full bg-rose-500 px-8 py-3 text-lg font-medium hover:bg-rose-400 active-scale:95">Start</button>
    </div>
  )
}

export default App
