import { useState } from 'react'
import { ArrowDownToLine, ArrowRight, BadgeCheck, BriefcaseBusiness, CalendarDays, Check, ChevronDown, Clock3, MapPin, MoreHorizontal, Star, ToggleLeft, ToggleRight, Wallet, X } from 'lucide-react'
import { IconForService, MetricCard, SectionHeading, StatusBadge } from '../shared'

export default function ProviderDashboard({ bookings, onStatusChange }) {
  const [online, setOnline] = useState(true)
  const [filter, setFilter] = useState('All jobs')
  const requests = bookings.filter((booking) => booking.status === 'Pending')
  const jobs = bookings.filter((booking) => booking.provider === 'Karthik M.' && ['Confirmed', 'In Progress', 'Completed'].includes(booking.status))
  const shownJobs = filter === 'All jobs' ? jobs : jobs.filter((booking) => booking.status === filter)
  const earnings = bookings.filter((booking) => booking.provider === 'Karthik M.' && booking.status === 'Completed' && booking.date === 'Today').reduce((sum, booking) => sum + booking.amount, 0)

  return (
    <main className="dashboard-shell provider-shell">
      <div className="dashboard-heading-row">
        <div><div className="eyebrow">SATURDAY, DECEMBER 26, 2026</div><h1>Good morning, Karthik <span className="wave">✳</span></h1><p>Here’s what’s happening with your work today.</p></div>
        <button className={`availability-pill ${online ? 'is-online' : 'is-offline'}`} onClick={() => setOnline(!online)}>{online ? <ToggleRight size={25} /> : <ToggleLeft size={25} />}<span><b>{online ? 'You’re online' : 'You’re offline'}</b><small>{online ? 'Accepting new jobs' : 'Not taking new jobs'}</small></span><ChevronDown size={15} /></button>
      </div>
      {!online && <div className="offline-notice"><X size={16} /> You’re offline. New job requests are paused until you go online.</div>}
      <section className="metric-grid">
        <MetricCard icon={Wallet} label="Today's earnings" value={`₹${earnings.toLocaleString('en-IN')}`} change="+12.5%" tone="green" />
        <MetricCard icon={BriefcaseBusiness} label="Completed jobs" value="128" change="This month" tone="blue" />
        <MetricCard icon={Star} label="Average rating" value="4.92" change="From 86 reviews" tone="amber" />
        <MetricCard icon={CalendarDays} label="Upcoming jobs" value={jobs.filter((job) => job.status !== 'Completed').length.toString().padStart(2, '0')} change="Next 7 days" tone="purple" />
      </section>
      <div className="provider-layout">
        <section className="dashboard-panel requests-panel">
          <div className="panel-heading"><div><div className="eyebrow">NEW OPPORTUNITIES</div><h2>Job requests <span className="request-count">{requests.length}</span></h2></div><button className="icon-button" aria-label="More options"><MoreHorizontal size={20} /></button></div>
          {requests.length ? <div className="request-list">{requests.map((booking) => <article className="request-card" key={booking.id}>
            <div className="request-card-top"><div className={`service-icon ${booking.service === 'Electrical' ? 'amber' : 'blue'}`}><IconForService name={booking.service} size={19} /></div><div className="request-name"><h3>{booking.service}</h3><span>Request #{booking.id}</span></div><strong>₹{booking.amount}</strong></div>
            <div className="request-customer"><div className="avatar-small">{booking.customer.split(' ').map((part) => part[0]).join('')}</div><div><b>{booking.customer}</b><small>{booking.phone}</small></div><span className="request-time"><Clock3 size={13} />{booking.date}, {booking.slot.split(' – ')[0]}</span></div>
            <div className="request-address"><MapPin size={14} />{booking.address}</div>
            <div className="request-actions"><button className="button-primary" disabled={!online} onClick={() => onStatusChange(booking.id, 'Confirmed')}><Check size={15} /> Accept job</button><button className="decline-button" disabled={!online} onClick={() => onStatusChange(booking.id, 'Declined')}><X size={15} /> Decline</button></div>
          </article>)}</div> : <div className="empty-state"><BadgeCheck size={22} /><p>You’re all caught up. New requests will show up here.</p></div>}
          <button className="panel-footer-link">View request history <ArrowRight size={15} /></button>
        </section>
        <section className="dashboard-panel jobs-panel">
          <div className="panel-heading"><div><div className="eyebrow">YOUR SCHEDULE</div><h2>My jobs</h2></div><button className="button-outline"><CalendarDays size={14} /> Calendar</button></div>
          <div className="job-filter">{['All jobs', 'Confirmed', 'In Progress', 'Completed'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <div className="provider-job-list">{shownJobs.length ? shownJobs.map((job) => <article className="provider-job" key={job.id}>
            <div className="job-date-marker"><b>{job.date === 'Today' ? '26' : job.date === 'Tomorrow' ? '27' : job.date.match(/\d+/)?.[0] || '28'}</b><small>DEC</small></div>
            <div className="provider-job-content"><div className="provider-job-title"><h3>{job.service}</h3><StatusBadge status={job.status} /></div><span><Clock3 size={13} />{job.slot}</span><span><MapPin size={13} />{job.address}</span><small>Customer: {job.customer}</small>{job.status === 'Confirmed' && <button className="job-update-button" onClick={() => onStatusChange(job.id, 'In Progress')}>Mark as started <ArrowRight size={14} /></button>}{job.status === 'In Progress' && <button className="job-update-button complete" onClick={() => onStatusChange(job.id, 'Completed')}>Mark as completed <Check size={14} /></button>}</div>
          </article>) : <div className="empty-state"><CalendarDays size={22} /><p>No {filter.toLowerCase()} jobs right now.</p></div>}</div>
          <button className="panel-footer-link">See all jobs <ArrowRight size={15} /></button>
        </section>
      </div>
      <div className="provider-bottom-banner"><div className="banner-icon"><ArrowDownToLine size={19} /></div><div><b>Get the most out of ServeEase</b><span>Complete your profile to get matched with even more local customers.</span></div><button>Complete profile <ArrowRight size={15} /></button></div>
    </main>
  )
}
