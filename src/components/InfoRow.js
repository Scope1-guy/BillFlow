import Icon from './Icon'

// A row with an icon tile, a small label and a value. Shows nothing if the value is empty.
export default function InfoRow({ icon, label, value }) {
  if (!value) return null
  return (
    <div className="info-row">
      <span className="info-tile"><Icon name={icon} size={18} /></span>
      <span className="info-text">
        <span className="info-label">{label}</span>
        <span className="info-value pre-line">{value}</span>
      </span>
    </div>
  )
}