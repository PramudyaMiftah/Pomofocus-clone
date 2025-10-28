'use client'

import { useState, useEffect, useRef } from 'react'
import Timer from '../components/Timer'
import TaskList from '../components/TaskList'
import { playAlert } from '../utils/audioAlert'

export default function Home() {
  // Timer modes configuration
  const TIMER_MODES = {
    pomodoro: { label: 'Pomodoro', duration: 25 * 60 },
    shortBreak: { label: 'Short Break', duration: 5 * 60 },
    longBreak: { label: 'Long Break', duration: 15 * 60 }
  }

  // State management
  const [currentMode, setCurrentMode] = useState('pomodoro')
  const [timeLeft, setTimeLeft] = useState(TIMER_MODES.pomodoro.duration)
  const [isRunning, setIsRunning] = useState(false)
  const [tasks, setTasks] = useState([])
  const [pomodoroCount, setPomodoroCount] = useState(0)

  const intervalRef = useRef(null)
  const audioRef = useRef(null)

  // Update document title with remaining time
  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60
    document.title = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} - ${TIMER_MODES[currentMode].label}`
  }, [timeLeft, currentMode])

  // Timer countdown logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimerComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft])

  // Handle timer completion
  const handleTimerComplete = () => {
    setIsRunning(false)
    
    // Play audio notification with fallback to generated beep
    playAlert(audioRef.current)

    // Auto-switch logic
    if (currentMode === 'pomodoro') {
      const newCount = pomodoroCount + 1
      setPomodoroCount(newCount)
      
      // After 4 pomodoros, take a long break
      if (newCount % 4 === 0) {
        switchMode('longBreak')
      } else {
        switchMode('shortBreak')
      }
    } else {
      switchMode('pomodoro')
    }
  }

  // Switch between timer modes
  const switchMode = (mode) => {
    setCurrentMode(mode)
    setTimeLeft(TIMER_MODES[mode].duration)
    setIsRunning(false)
  }

  // Toggle timer start/pause
  const toggleTimer = () => {
    setIsRunning(!isRunning)
  }

  // Skip to next session
  const skipSession = () => {
    setTimeLeft(0)
    setIsRunning(false)
    handleTimerComplete()
  }

  // Task management functions
  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      pomodoros: 1
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const updateTaskPomodoros = (id, pomodoros) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, pomodoros } : task
    ))
  }

  return (
    <main className="app">
      <div className="container">
        <header className="header">
          <h1 className="logo">Pomofocus</h1>
        </header>

        <Timer
          currentMode={currentMode}
          timeLeft={timeLeft}
          isRunning={isRunning}
          timerModes={TIMER_MODES}
          onModeSwitch={switchMode}
          onToggleTimer={toggleTimer}
          onSkipSession={skipSession}
        />

        <TaskList
          tasks={tasks}
          onAddTask={addTask}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onUpdatePomodoros={updateTaskPomodoros}
        />

        {/* Hidden audio element for timer completion */}
        <audio ref={audioRef} src="/alert.mp3" preload="auto" />
      </div>
    </main>
  )
}
