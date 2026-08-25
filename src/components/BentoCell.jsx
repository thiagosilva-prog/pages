export default function BentoCell({ span = 2, tone, icon, title, children }) {
  const cellClass = ['cell', 'glass', `c-${span}`, tone && `tone-${tone}`].filter(Boolean).join(' ')
  const iconClass = ['cell-icon', tone && `tone-${tone}-icon`].filter(Boolean).join(' ')

  return (
    <div className={cellClass}>
      {icon && <div className={iconClass}>{icon}</div>}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
}
