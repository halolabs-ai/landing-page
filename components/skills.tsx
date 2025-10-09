interface SkillProps {
  name: string
  percentage: number
}

function SkillItem({ name, percentage }: SkillProps) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-gray-400">{percentage}%</span>
      </div>
      <div className="h-2 bg-card rounded-full">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  )
}

export function Skills() {
  return (
    null
  )
}
