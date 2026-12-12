import { NavLink } from 'react-router-dom'
import Icon from './Icon'

const tabs = [
  { to: '/', label: 'Home', icon: 'dashboard', end: true },
  { to: '/invoices', label: 'Invoices', icon: 'invoices' },
  { to: '/receipts', label: 'Receipts', icon: 'receipt' },
  { to: '/clients', label: 'Clients', icon: 'clients' },
]

// Shown on phones and tablets only (see the CSS). "More" opens the full menu.
export default function BottomNav({ onMore }) {
  return (
    <nav className="bottom-nav" aria-label="Quick navigation">
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} className={({ isActive }) => `bottom-tab ${isActive ? 'active' : ''}`}>
          <Icon name={tab.icon} size={22} />
          <span>{tab.label}</span>
        </NavLink>
      ))}
      <button type="button" className="bottom-tab" onClick={onMore}>
        <Icon name="more" size={22} />
        <span>More</span>
      </button>
    </nav>
  )
}