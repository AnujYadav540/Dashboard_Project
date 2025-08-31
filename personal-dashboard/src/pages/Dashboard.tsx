import { useState } from 'react'
import ThemeToggle from '../components/ThemeToggle'
import ProgressCard from '../components/ProgressCard'
import StatsCard from '../components/StatsCard'
import BadgesCard from '../components/BadgesCard'
import ActivityCard from '../components/ActivityCard'

interface DashboardProps {
  onCheckInClick: () => void
  isDarkMode: boolean
  toggleTheme: () => void
}

const Dashboard = ({ onCheckInClick, isDarkMode, toggleTheme }: DashboardProps) => {
  const [showMotivation, setShowMotivation] = useState(false)
  
  const userStats = {
    level: 12,
    xp: 1250,
    nextLevel: 1500,
    streak: 7,
    totalTasks: 124,
    completedTasks: 98,
  }
  
  const badges = [
    { id: 1, name: 'Early Bird', icon: '🌅', achieved: true },
    { id: 2, name: 'Consistency King', icon: '👑', achieved: true },
    { id: 3, name: 'Task Master', icon: '✅', achieved: true },
    { id: 4, name: 'Night Owl', icon: '🦉', achieved: false },
    { id: 5, name: 'Weekend Warrior', icon: '⚔️', achieved: false },
  ]
  
  const recentActivity = [
    { id: 1, action: 'Completed task', task: 'Morning Meditation', date: '2 hours ago' },
    { id: 2, action: 'Earned badge', badge: 'Consistency King', date: 'Yesterday' },
    { id: 3, action: 'Reached level', level: 12, date: '2 days ago' },
    { id: 4, action: 'Completed task', task: 'Weekly Planning', date: '3 days ago' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Personal Dashboard</h1>
        <div className="flex items-center space-x-4">
          <button 
            onClick={onCheckInClick}
            className="btn btn-primary"
          >
            Daily Check-in
          </button>
          <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <ProgressCard 
            level={userStats.level} 
            xp={userStats.xp} 
            nextLevel={userStats.nextLevel} 
            streak={userStats.streak} 
          />
        </div>
        <div>
          <StatsCard 
            totalTasks={userStats.totalTasks} 
            completedTasks={userStats.completedTasks} 
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BadgesCard badges={badges} />
        <ActivityCard activities={recentActivity} />
      </div>
      
      {showMotivation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Daily Motivation</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              "Success is not final, failure is not fatal: It is the courage to continue that counts."
            </p>
            <div className="flex justify-end">
              <button 
                onClick={() => setShowMotivation(false)}
                className="btn btn-primary"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard 