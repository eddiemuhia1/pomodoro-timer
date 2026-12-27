# 🌳 Bonsai Focus

A Pomodoro timer where your focus grows a bonsai tree. Name your mission, press Start, and watch the tree grow. Each finished session adds a tree to your garden.

**Live demo:** https://eddiemuhia1.github.io/pomodoro-timer/

## Features

- 25 minute focus sessions and 5 minute breaks
- A bonsai that grows every 5 minutes and blossoms when you finish
- Mission names, so you know what each session was for
- A garden of completed sessions, saved in your browser
- Progress bar and alarm sound
- Time shown in the browser tab
- Light and dark mode

## How to use it

1. Type your mission.
2. Press **Start** and focus until the alarm sounds.
3. Press **Start** again to begin your break.

## Built with

- React (`useState`, `useEffect`)
- Tailwind CSS
- Vite
- SVG for the bonsai
- Web Audio API for the alarm
- `localStorage` for the garden

## Run it locally

```bash
git clone https://github.com/YOUR-USERNAME/pomodoro-timer.git
cd pomodoro-timer/pomodoro-timer
npm install
npm run dev
```

Then open the link shown in your terminal.

## What I learned

- Cleaning up intervals so timers don't stack
- Passing props between components
- Showing different screens with conditional rendering
- Saving data with `localStorage`

## Coming next

- A wilting tree when you reset a session early
