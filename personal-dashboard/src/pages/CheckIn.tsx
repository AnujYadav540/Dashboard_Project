import { useState } from 'react'
import ThemeToggle from '../components/ThemeToggle'

interface CheckInProps {
  onBackClick: () => void
  isDarkMode: boolean
  toggleTheme: () => void
}

const CheckIn = ({ onBackClick, isDarkMode, toggleTheme }: CheckInProps) => {
  const [mood, setMood] = useState<number | null>(null)
  const [activities, setActivities] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  
  const moodOptions = [
    { value: 1, emoji: '😔', label: 'Bad' },
    { value: 2, emoji: '😐', label: 'Okay' },
    { value: 3, emoji: '🙂', label: 'Good' },
    { value: 4, emoji: '😄', label: 'Great' },
    { value: 5, emoji: '🤩', label: 'Amazing' },
  ]
  
  const activityOptions = [
    'Exercise', 'Meditation', 'Reading', 'Coding', 'Learning',
    'Family Time', 'Socializing', 'Hobbies', 'Work', 'Rest'
  ]
  
  const handleActivityToggle = (activity: string) => {
    if (activities.includes(activity)) {
      setActivities(activities.filter(a => a !== activity))
    } else {
      setActivities([...activities, activity])
    }
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mood !== null) {
      // In a real app, we would save the data here
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        onBackClick()
      }, 2000)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBackClick}
            className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Daily Check-in</h1>
        </div>
        <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">How are you feeling today?</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {moodOptions.map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => setMood(option.value)}
                className={`flex flex-col items-center p-4 rounded-lg transition-all ${
                  mood === option.value 
                    ? 'bg-primary-100 dark:bg-primary-900 ring-2 ring-primary-500' 
                    : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-4xl mb-2">{option.emoji}</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">What did you do today?</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {activityOptions.map(activity => (
              <button
                key={activity}
                type="button"
                onClick={() => handleActivityToggle(activity)}
                className={`py-2 px-4 rounded-lg text-center transition-all ${
                  activities.includes(activity)
                    ? 'bg-secondary-500 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700'
                }`}
              >
                {activity}
              </button>
            ))}
          </div>
        </div>
        
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Additional notes</h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="input min-h-[120px]"
            placeholder="Write any thoughts or reflections about your day..."
          ></textarea>
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={mood === null}
          >
            Complete Check-in
          </button>
        </div>
      </form>
      
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg max-w-md w-full text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Check-in Complete!</h3>
            <p className="text-gray-700 dark:text-gray-300">
              You've earned 50 XP for your daily check-in.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default CheckIn 