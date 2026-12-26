import { Activity, AirVent, Brush, Droplets, Scissors, Sparkles, Wrench, Zap } from 'lucide-react'

export const iconMap = {
  Plumbing: Droplets,
  Electrical: Zap,
  'Home Cleaning': Sparkles,
  'AC Repair': AirVent,
  'Salon at Home': Scissors,
  Painting: Brush,
  Repair: Wrench,
}

export const IconForService = ({ name, ...props }) => {
  const Icon = iconMap[name] || Activity
  return <Icon {...props} />
}

export function StatusBadge({ status }) {
  const tone = {
    Pending: 'status-pending',
    Confirmed: 'status-confirmed',
    'In Progress': 'status-progress',
    Completed: 'status-completed',
    Declined: 'status-declined',
    Approved: 'status-confirmed',
  }[status] || 'status-pending'
  return <span className={`status-badge ${tone}`}><i />{status}</span>
}

export function MetricCard({ icon: Icon, label, value, change, tone = 'green' }) {
  return (
    <div className="metric-card">
      <div className={`metric-icon ${tone}`}><Icon size={19} /></div>
      <p className="metric-label">{label}</p>
      <div className="metric-value-row"><strong>{value}</strong>{change && <span className="metric-change">{change}</span>}</div>
    </div>
  )
}

export function SectionHeading({ eyebrow, title, action, onAction }) {
  return (
    <div className="section-heading">
      <div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2></div>
      {action && <button className="text-action" onClick={onAction}>{action}</button>}
    </div>
  )
}
