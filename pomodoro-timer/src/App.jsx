import { useState, useEffect } from 'react'
import Bonsai from './Bonsai'
import playAlarm from './playAlarm'

const SESSION = 25 * 60
const BREAK = 5 * 60

function App() {
  const [isRunning, setIsRunning] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(SESSION)
  const [mission, setMission] = useState('')
  const [mode, setMode] = useState('focus')
  const [isDark, setIsDark] = useState(true)
  const [garden, setGarden] = useState(() => {
    const saved = localStorage.getItem('garden')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('garden', JSON.stringify(garden))
  }, [garden])

  useEffect(() => {
    if (!isRunning) return

    const endTime = Date.now() + secondsLeft * 1000
    const intervalId = setInterval(() => {
      setSecondsLeft(Math.max(0, Math.round((endTime - Date.now()) / 1000)))
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isRunning])

  useEffect(() => {
    if (secondsLeft !== 0) return

    playAlarm()
    setIsRunning(false)

  
    if (mode === 'focus') {
      setGarden((prev) => [...prev, { id: Date.now(), mission: mission || 'Focus session' }])
      setMode('break')
      setSecondsLeft(BREAK)
    } else {
      setMode('focus')
      setSecondsLeft(SESSION)
    }
  }, [secondsLeft, mode, mission])

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')
  const stage = mode === 'break' ? 5 : Math.floor((SESSION - secondsLeft) / (SESSION / 5))

  const total = mode === 'break' ? BREAK : SESSION
  const progress = ((total - secondsLeft) / total) * 100

  // time in the browser tab
  useEffect(() => {
    document.title = `${minutes}:${seconds} - ${mode === 'break' ? 'Break' : 'Focus'}`
  }, [minutes, seconds, mode])

  function resetTimer() {
    setIsRunning(false)
    setSecondsLeft(SESSION)
    setMode('focus')
  }

  // dark and light mode
  const darkBg = mode === 'break' ? 'bg-emerald-900' : 'bg-slate-900'
  const lightBg = mode === 'break' ? 'bg-emerald-100' : 'bg-slate-100'
  const theme = isDark ? `${darkBg} text-white` : `${lightBg} text-slate-900`

  return (
    <div className={`min-h-screen flex flex-col gap-6 items-center justify-center ${theme}`}>
      <button onClick={() => setIsDark(!isDark)} className="rounded-full border border-slate-500 px-4 py-1 text-sm hover:opacity-70">
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>

      {mode === 'break' ? (
        <h1 className="text-2xl font-semibold">Break time</h1>
      ) : isRunning ? (
        <h1 className="text-2xl font-semibold">
          {mission ? `${mission} Focus session` : 'Focus session'}
        </h1>
      ) : (
        <input
          type="text"
          value={mission}
          onChange={(e) => setMission(e.target.value)}
          placeholder="Name your Mission"
          className="w-72 border-b-2 border-slate-600 bg-transparent py-2 text-center text-2xl outline-none focus:border-rose-400"
        />
      )}

      <Bonsai stage={stage} />
      <p className="text-8xl font-bold tracking-tight">{minutes}:{seconds}</p>

      <div className="h-2 w-72 overflow-hidden rounded-full bg-slate-700">
        <div
          className="h-full bg-rose-400 transition-all duration-1000 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex gap-4">
        <button onClick={() => setIsRunning(!isRunning)} className="rounded-full bg-rose-500 px-8 py-3 text-lg font-medium text-white hover:bg-rose-400 active:scale-95">
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={resetTimer} className="rounded-full bg-rose-500 px-8 py-3 text-lg font-medium text-white hover:bg-rose-400 active:scale-95">
          Reset
        </button>
      </div>

     
      {garden.length > 0 && (
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-lg font-semibold">My garden ({garden.length})</h2>
          <div className="flex flex-wrap justify-center gap-4 px-4">
            {garden.map((tree) => (
              <div key={tree.id} className="flex flex-col items-center">
                <Bonsai stage={5} className="h-20 w-20" />
                <p className="max-w-24 truncate text-sm">{tree.mission}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App