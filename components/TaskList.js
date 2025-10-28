'use client'

import { useState } from 'react'

/**
 * TaskList Component
 * Manages the to-do list for tracking tasks during Pomodoro sessions
 */
export default function TaskList({ tasks, onAddTask, onToggleTask, onDeleteTask, onUpdatePomodoros }) {
  const [newTaskText, setNewTaskText] = useState('')
  const [isAddingTask, setIsAddingTask] = useState(false)

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    if (newTaskText.trim()) {
      onAddTask(newTaskText.trim())
      setNewTaskText('')
      setIsAddingTask(false)
    }
  }

  // Calculate task statistics
  const completedTasks = tasks.filter(task => task.completed).length
  const totalTasks = tasks.length
  const totalPomodoros = tasks.reduce((sum, task) => sum + task.pomodoros, 0)
  const completedPomodoros = tasks
    .filter(task => task.completed)
    .reduce((sum, task) => sum + task.pomodoros, 0)

  return (
    <div className="task-container">
      <div className="task-header">
        <h3>Tasks</h3>
        <div className="task-stats">
          <span>{completedPomodoros}/{totalPomodoros} Pomodoros</span>
        </div>
      </div>

      {/* Task list */}
      <div className="task-list">
        {tasks.length === 0 && !isAddingTask && (
          <div className="empty-state">
            <p>No tasks yet. Add one to get started!</p>
          </div>
        )}

        {tasks.map(task => (
          <div 
            key={task.id} 
            className={`task-item ${task.completed ? 'completed' : ''}`}
          >
            <div className="task-checkbox">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
            </div>
            <div className="task-content">
              <div className="task-text">{task.text}</div>
              <div className="task-pomodoros">
                <button 
                  className="pomodoro-btn"
                  onClick={() => onUpdatePomodoros(task.id, Math.max(1, task.pomodoros - 1))}
                >
                  -
                </button>
                <span>{task.pomodoros}</span>
                <button 
                  className="pomodoro-btn"
                  onClick={() => onUpdatePomodoros(task.id, task.pomodoros + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <button 
              className="delete-btn"
              onClick={() => onDeleteTask(task.id)}
              aria-label="Delete task"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        ))}

        {/* Add task form */}
        {isAddingTask && (
          <form onSubmit={handleSubmit} className="task-form">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="What are you working on?"
              className="task-input"
              autoFocus
            />
            <div className="task-form-actions">
              <button type="submit" className="btn-save">
                Save
              </button>
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => {
                  setIsAddingTask(false)
                  setNewTaskText('')
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Add task button */}
      {!isAddingTask && (
        <button 
          className="add-task-btn"
          onClick={() => setIsAddingTask(true)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="16"></line>
            <line x1="8" y1="12" x2="16" y2="12"></line>
          </svg>
          Add Task
        </button>
      )}
    </div>
  )
}
