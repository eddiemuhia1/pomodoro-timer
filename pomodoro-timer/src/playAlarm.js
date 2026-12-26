function playAlarm() {
  const audio = new AudioContext()
  const volume = audio.createGain()
  volume.gain.value = 0.2
  volume.connect(audio.destination)

   const delays = Array.from({ length: 12 }, (_, i) => i * 0.4)

  delays.forEach((delay) => {
    const beep = audio.createOscillator()
    beep.frequency.value = 880
    beep.connect(volume)
    beep.start(audio.currentTime + delay)
    beep.stop(audio.currentTime + delay + 0.25)
  })

  setTimeout(() => audio.close(), 6000)
}

export default playAlarm