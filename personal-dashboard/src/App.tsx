import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import CheckIn from './pages/CheckIn'

function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'checkin'>('dashboard')
  const [isDarkMode, setIsDarkMode] = useState(false)

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev)
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 py-8">
        {currentPage === 'dashboard' ? (
          <Dashboard 
            onCheckInClick={() => setCurrentPage('checkin')} 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme} 
          />
        ) : (
          <CheckIn 
            onBackClick={() => setCurrentPage('dashboard')} 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme} 
          />
        )}
      </div>
    </div>
  )
}

export default App 