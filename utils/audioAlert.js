/**
 * Audio Alert Utility
 * Provides both file-based and programmatic audio notifications
 */

/**
 * Generate a beep sound using Web Audio API
 * This is a fallback when audio file is not available
 */
export const generateBeep = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    // Configure the beep sound
    oscillator.type = 'sine' // Sine wave for smooth tone
    oscillator.frequency.value = 800 // 800 Hz frequency
    gainNode.gain.value = 0.3 // 30% volume

    // Play the beep for 0.5 seconds
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)

    // Cleanup
    oscillator.onended = () => {
      audioContext.close()
    }
  } catch (error) {
    console.warn('Could not generate audio beep:', error)
  }
}

/**
 * Play audio alert with fallback to generated beep
 */
export const playAlert = (audioElement) => {
  if (audioElement && audioElement.src) {
    // Try to play the audio file
    audioElement.play().catch(() => {
      // If audio file fails, use generated beep
      generateBeep()
    })
  } else {
    // No audio file, use generated beep
    generateBeep()
  }
}
