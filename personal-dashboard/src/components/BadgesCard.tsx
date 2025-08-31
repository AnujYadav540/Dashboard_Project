interface Badge {
  id: number
  name: string
  icon: string
  achieved: boolean
}

interface BadgesCardProps {
  badges: Badge[]
}

const BadgesCard = ({ badges }: BadgesCardProps) => {
  const achievedBadges = badges.filter(badge => badge.achieved).length
  
  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Badges</h2>
        <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {achievedBadges}/{badges.length} earned
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        {badges.map(badge => (
          <div 
            key={badge.id}
            className={`flex flex-col items-center justify-center p-4 rounded-lg ${
              badge.achieved 
                ? 'bg-white dark:bg-gray-800' 
                : 'bg-gray-100 dark:bg-gray-900 opacity-50'
            }`}
          >
            <div className="text-3xl mb-2">{badge.icon}</div>
            <div className="text-sm font-medium text-center text-gray-900 dark:text-white">
              {badge.name}
            </div>
            {!badge.achieved && (
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Locked</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default BadgesCard