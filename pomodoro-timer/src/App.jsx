import { useState, useEffect } from 'react'
import Bonsai from './Bonsai'
import './App.css'

const SESSION = 25*60

function App() {
  const [isRunning, setIsRunning] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [mission, setMission] = useState('')

  
  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    
    return () => clearInterval(intervalId)
  }, [isRunning])

  
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')
  const stage = Math.floor((SESSION - secondsLeft) / (SESSION / 5))

  function resetTimer (){
    setIsRunning (false)
    setSecondsLeft (SESSION)
  }


  return (
    <div className="min-h-screen flex flex-col gap-6 items-center justify-center text-white bg-slate-900">
     
     {isRunning ? ( <h1 className="font-semibold text-2xl"> {mission || " Focus session" }</h1> ) : 
     (< input type="text" value={mission} onChange={(e) => setMission(e.target.value)}  placeholder="Name your Mission"  className="w-72 border-b-2 border-slate-600 bg-transparent py-2 text-center text-2xl outline-none focus:border-rose-400"/>)
     }

     <Bonsai stage={stage}/>  
     <p className="text-8xl font-bold tracking-tight">{minutes}:{seconds}</p>


     <div className="flex gap-4">
        <button onClick={() => setIsRunning(!isRunning)} className="rounded-full bg-rose-500 px-8 py-3 text-lg font-medium hover:bg-rose-400 active-scale:95">
          {isRunning ? 'Pause': 'Start'}</button>
        <button onClick={resetTimer} className="rounded-full bg-rose-500 px-8 py-3 text-lg font-medium hover:bg-rose-400 active-scale:95">
          Reset</button>

     </div>
     
    </div>
  )
}

export default App
