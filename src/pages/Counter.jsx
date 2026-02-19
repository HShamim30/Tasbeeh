import { useState, useEffect, useCallback } from 'react'
import SEO from '../components/SEO'
import duas from '../data/duas.json'

const TARGETS = [33, 99, 100, 500]
const STORAGE_KEY = 'tasbeeh_data'

function Counter() {
  const [selectedDhikr, setSelectedDhikr] = useState(duas[0])
  const [count, setCount] = useState(0)
  const [target, setTarget] = useState(33)
  const [customTarget, setCustomTarget] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)

  // Load saved data from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        if (data.dhikrId) {
          const dhikr = duas.find(d => d.id === data.dhikrId)
          if (dhikr) setSelectedDhikr(dhikr)
        }
        if (typeof data.count === 'number') setCount(data.count)
        if (typeof data.target === 'number') setTarget(data.target)
      }
    } catch (e) {
      console.error('Error loading saved data:', e)
    }
  }, [])

  // Save data to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        dhikrId: selectedDhikr.id,
        count,
        target
      }))
    } catch (e) {
      console.error('Error saving data:', e)
    }
  }, [selectedDhikr, count, target])

  // Vibrate if supported
  const vibrate = useCallback(() => {
    if (navigator.vibrate) {
      navigator.vibrate(30)
    }
  }, [])

  // Increment counter
  const increment = useCallback(() => {
    setCount(prev => prev + 1)
    setIsAnimating(true)
    vibrate()
    setTimeout(() => setIsAnimating(false), 150)
  }, [vibrate])

  // Decrement counter
  const decrement = useCallback(() => {
    setCount(prev => Math.max(0, prev - 1))
  }, [])

  // Reset counter
  const reset = useCallback(() => {
    setCount(0)
  }, [])

  // Handle dhikr change
  const handleDhikrChange = (e) => {
    const dhikr = duas.find(d => d.id === parseInt(e.target.value))
    if (dhikr) {
      setSelectedDhikr(dhikr)
      setCount(0)
    }
  }

  // Handle target change
  const handleTargetChange = (newTarget) => {
    setTarget(newTarget)
    setCustomTarget('')
  }

  // Handle custom target
  const handleCustomTarget = (e) => {
    const value = e.target.value
    setCustomTarget(value)
    const num = parseInt(value)
    if (num > 0 && num <= 10000) {
      setTarget(num)
    }
  }

  // Calculate progress
  const progress = Math.min((count / target) * 100, 100)
  const isComplete = count >= target

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault()
        increment()
      } else if (e.code === 'Minus' || e.code === 'NumpadSubtract') {
        e.preventDefault()
        decrement()
      } else if (e.code === 'KeyR' && e.ctrlKey) {
        e.preventDefault()
        reset()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [increment, decrement, reset])

  // Group duas by category
  const categories = [...new Set(duas.map(d => d.category))]

  return (
    <>
      <SEO 
        title="Tasbeeh Counter - Free Online Dhikr Counter | Digital Tasbeeh"
        description="Use our free digital tasbeeh counter to track your dhikr. Count Subhanallah, Alhamdulillah, Allahu Akbar and more with our beautiful Islamic counter app."
        keywords="tasbeeh counter, dhikr counter, tasbih counter online, islamic counter, muslim counter app"
        canonical="https://digitaltasbeeh.com/counter"
      />

      <section className="counter-page">
        <div className="container counter-container">
          {/* Dhikr Selector */}
          <div className="dhikr-selector">
            <label htmlFor="dhikr-select" className="form-label">
              Select Dhikr
            </label>
            <select 
              id="dhikr-select"
              className="form-select"
              value={selectedDhikr.id}
              onChange={handleDhikrChange}
              aria-label="Select dhikr to count"
            >
              {categories.map(category => (
                <optgroup key={category} label={category}>
                  {duas.filter(d => d.category === category).map(dhikr => (
                    <option key={dhikr.id} value={dhikr.id}>
                      {dhikr.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Dhikr Display */}
          <div className="dhikr-display" role="region" aria-label="Current dhikr">
            <p className="dhikr-arabic" lang="ar">{selectedDhikr.arabic}</p>
            <p className="dhikr-transliteration">{selectedDhikr.transliteration}</p>
            <p className="dhikr-translation">{selectedDhikr.translation}</p>
          </div>

          {/* Counter Circle */}
          <div className="counter-circle">
            <button
              className={`counter-button ${isAnimating ? 'animate' : ''}`}
              onClick={increment}
              aria-label={`Count: ${count}. Tap to increment. Target: ${target}`}
              aria-live="polite"
            >
              {count}
            </button>
          </div>

          {/* Progress Bar */}
          <div className="progress-container" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={target}>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="progress-text">
              <span>{count} / {target}</span>
              <span>{isComplete ? 'Complete!' : `${Math.round(progress)}%`}</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="counter-controls">
            <button 
              className="control-btn minus"
              onClick={decrement}
              aria-label="Decrease count by 1"
              disabled={count === 0}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
            <button 
              className="control-btn reset"
              onClick={reset}
              aria-label="Reset count to zero"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          </div>

          {/* Target Selection */}
          <div className="target-selector" role="group" aria-label="Select target count">
            {TARGETS.map(t => (
              <button
                key={t}
                className={`target-btn ${target === t && !customTarget ? 'active' : ''}`}
                onClick={() => handleTargetChange(t)}
                aria-pressed={target === t && !customTarget}
              >
                {t}
              </button>
            ))}
            <div className="custom-target">
              <input
                type="number"
                className="form-input"
                placeholder="Custom"
                value={customTarget}
                onChange={handleCustomTarget}
                min="1"
                max="10000"
                aria-label="Custom target count"
              />
            </div>
          </div>

          {/* Keyboard shortcuts hint */}
          <p style={{ 
            textAlign: 'center', 
            marginTop: '24px', 
            fontSize: '0.875rem',
            color: 'var(--color-text-muted)'
          }}>
            Press <kbd style={{ 
              padding: '2px 6px', 
              background: 'var(--color-bg-secondary)', 
              borderRadius: '4px',
              border: '1px solid var(--color-border)'
            }}>Space</kbd> or tap the circle to count
          </p>
        </div>
      </section>
    </>
  )
}

export default Counter
