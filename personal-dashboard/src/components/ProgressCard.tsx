interface ProgressCardProps {
  level: number
  xp: number
  nextLevel: number
  streak: number
}

const ProgressCard = ({ level, xp, nextLevel, streak }: ProgressCardProps) => {
  const progress = (xp / nextLevel) * 100
  
  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Progress</h2>
        <div className="flex items-center">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mr-2">Streak:</span>
          <div className="flex items-center bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 px-3 py-1 rounded-full">
            <span className="mr-1">🔥</span>
            <span className="font-medium">{streak} days</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mr-4">
          <span className="text-2xl font-bold text-primary-700 dark:text-primary-300">
            {level}
          </span>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Level {level}</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{xp}/{nextLevel} XP</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div 
              className="bg-primary-600 h-2.5 rounded-full" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Next reward</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">Badge: "Focus Master"</div>
        </div>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">XP needed</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">{nextLevel - xp} XP to level {level + 1}</div>
        </div>
      </div>
    </div>
  )
}

export default ProgressCard 