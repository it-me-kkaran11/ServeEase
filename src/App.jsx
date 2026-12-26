import { useEffect, useState } from 'react'
import { Bell, ChevronDown, CircleHelp, LayoutDashboard, Menu, PanelLeftClose, Shield, Sparkles, UserRound, Wrench } from 'lucide-react'
import CustomerDashboard from './components/customer/CustomerDashboard'
import ProviderDashboard from './components/provider/ProviderDashboard'
import AdminDashboard from './components/admin/AdminDashboard'
import { initialBookings, initialProviders, initialUsers } from './data/mockData'

const roles = [
  { id: 'Customer', icon: UserRound, caption: 'Book trusted local services' },
  { id: 'Service Provider', icon: Wrench, caption: 'Manage your work & earnings' },
  { id: 'Admin', icon: Shield, caption: 'Manage the ServeEase platform' },
]

function readSaved(key, fallback) {
  try {
    const saved = localStorage.getItem(`serveease-${key}`)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [role, setRole] = useState(() => readSaved('role', 'Customer'))
  const [bookings, setBookings] = useState(() => readSaved('bookings', initialBookings))
  const [providers, setProviders] = useState(() => readSaved('providers', initialProviders))
  const [users, setUsers] = useState(() => readSaved('users', initialUsers))
  const [roleMenu, setRoleMenu] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  useEffect(() => { localStorage.setItem('serveease-role', JSON.stringify(role)) }, [role])
  useEffect(() => { localStorage.setItem('serveease-bookings', JSON.stringify(bookings)) }, [bookings])
  useEffect(() => { localStorage.setItem('serveease-providers', JSON.stringify(providers)) }, [providers])
  useEffect(() => { localStorage.setItem('serveease-users', JSON.stringify(users)) }, [users])

  function createBooking(service, details) {
    const latestId = bookings.reduce((latest, booking) => Math.max(latest, Number(booking.id.replace('SE-', '')) || 0), 0)
    const newBooking = {
      id: `SE-${latestId + 1}`,
      service: service.name,
      customer: 'You',
      phone: '+91 98765 43210',
      provider: 'Finding a pro',
      date: details.date,
      slot: details.slot,
      address: details.address,
      amount: service.price,
      status: 'Pending',
      created: 'Just now',
    }
    setBookings((current) => [newBooking, ...current])
  }

  function changeBookingStatus(id, status) {
    setBookings((current) => current.map((booking) => booking.id === id ? {
      ...booking,
      status,
      provider: status === 'Confirmed' ? 'Karthik M.' : booking.provider,
    } : booking))
  }

  function cancelBooking(id) {
    changeBookingStatus(id, 'Declined')
  }

  const roleInfo = roles.find((item) => item.id === role) || roles[0]

  return (
    <div className={`app app-${role.toLowerCase().replace(' ', '-')}`}>
      <div className="role-bar">
        <button className="role-brand" onClick={() => setRole('Customer')} aria-label="ServeEase home"><span className="role-brand-icon"><Sparkles size={15} /></span><span>serveease <small>PREVIEW</small></span></button>
        <div className="role-switch-area">
          <span className="switch-label">VIEW AS</span>
          <div className="role-switch-wrap">
            <button className="role-switch-button" onClick={() => setRoleMenu(!roleMenu)}><roleInfo.icon size={15} /><span>{role}</span><ChevronDown size={14} /></button>
            {roleMenu && <div className="role-menu">{roles.map(({ id, icon: Icon, caption }) => <button key={id} className={role === id ? 'selected' : ''} onClick={() => { setRole(id); setRoleMenu(false) }}><span className="role-menu-icon"><Icon size={16} /></span><span><b>{id}</b><small>{caption}</small></span>{role === id && <span className="role-menu-check">✓</span>}</button>)}</div>}
          </div>
        </div>
        <div className="role-bar-right">
          <span className="preview-status"><i /> All changes saved</span>
          <button className="top-icon-button" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications"><Bell size={17} /><i /></button>
          <button className="top-icon-button help-button" aria-label="Help"><CircleHelp size={17} /></button>
          {notificationsOpen && <div className="notification-popover"><b>You’re all caught up</b><span>New updates and booking activity will appear here.</span></div>}
        </div>
      </div>
      {role === 'Customer' ? <CustomerDashboard bookings={bookings} onBook={createBooking} onCancel={cancelBooking} /> : (
        <>
          <header className="dashboard-topbar">
            <a className="dashboard-brand" href="#" onClick={(event) => event.preventDefault()}><span className="brand-mark"><span /></span><span>serve<span className="brand-green">ease</span></span></a>
            <div className="dashboard-top-links"><span className="workspace-label"><LayoutDashboard size={15} /> {roleInfo.caption}</span><button className="workspace-icon" aria-label="Menu"><Menu size={19} /></button></div>
            <div className="dashboard-user-area"><button className="dashboard-notification" aria-label="Notifications"><Bell size={17} /><i /></button><span className="user-divider" /><button className="dashboard-profile"><span className={`profile-avatar ${role === 'Admin' ? 'admin-avatar' : ''}`}>{role === 'Admin' ? 'AD' : 'KM'}</span><span><b>{role === 'Admin' ? 'Admin' : 'Karthik Mani'}</b><small>{role}</small></span><ChevronDown size={14} /></button></div>
          </header>
          {role === 'Service Provider' ? <ProviderDashboard bookings={bookings} onStatusChange={changeBookingStatus} /> : <AdminDashboard bookings={bookings} providers={providers} setProviders={setProviders} users={users} setUsers={setUsers} onStatusChange={changeBookingStatus} />}
        </>
      )}
    </div>
  )
}
