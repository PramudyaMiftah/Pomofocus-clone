'use client'

/**
 * Timer Component
 * Displays the Pomodoro timer with mode selection and controls
 */
export default function Timer({ 
  currentMode, 
  timeLeft, 
  isRunning, 
  timerModes, 
  onModeSwitch, 
  onToggleTimer, 
  onSkipSession 
}) {
  
  // Format time in MM:SS format
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className={`timer-container ${currentMode}`}>
      {/* Mode selection buttons */}
      <div className="timer-modes">
        <button
          className={`mode-btn ${currentMode === 'pomodoro' ? 'active' : ''}`}
          onClick={() => onModeSwitch('pomodoro')}
        >
          Pomodoro
        </button>
        <button
          className={`mode-btn ${currentMode === 'shortBreak' ? 'active' : ''}`}
          onClick={() => onModeSwitch('shortBreak')}
        >
          Short Break
        </button>
        <button
          className={`mode-btn ${currentMode === 'longBreak' ? 'active' : ''}`}
          onClick={() => onModeSwitch('longBreak')}
        >
          Long Break
        </button>
      </div>

      {/* Timer display */}
      <div className="timer-display">
        {formatTime(timeLeft)}
      </div>

      {/* Timer controls */}
      <div className="timer-controls">
        <button 
          className="control-btn start-btn"
          onClick={onToggleTimer}
        >
          {isRunning ? 'PAUSE' : 'START'}
        </button>
        {isRunning && (
          <button 
            className="control-btn next-btn"
            onClick={onSkipSession}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M5 4l10 8-10 8V4z"/>
              <line x1="19" y1="5" x2="19" y2="19"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
