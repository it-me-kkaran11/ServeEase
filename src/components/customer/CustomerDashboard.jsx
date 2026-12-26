import { useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Heart, MapPin, Search, ShieldCheck, Star, X } from 'lucide-react'
import { services } from '../../data/mockData'
import { IconForService, SectionHeading, StatusBadge } from '../shared'

const cities = ['Chennai', 'Coimbatore']
const categories = ['All services', 'Plumbing', 'Electrical', 'Home Cleaning', 'AC Repair', 'Salon at Home']
const slots = ['9:00 AM', '11:30 AM', '2:00 PM', '4:30 PM']

function BookingModal({ service, city, onClose, onConfirm, onSuccess }) {
  const [date, setDate] = useState('Today, Dec 26')
  const [slot, setSlot] = useState(slots[1])
  const [address, setAddress] = useState(city === 'Coimbatore' ? '18, DB Road, RS Puram, Coimbatore' : '24, 2nd Main Road, Adyar, Chennai')
  const [confirmed, setConfirmed] = useState(false)

  function submit(event) {
    event.preventDefault()
    onConfirm({ date: date.startsWith('Today') ? 'Today' : date.startsWith('Tomorrow') ? 'Tomorrow' : date, slot: `${slot} – ${slot === '4:30 PM' ? '5:30 PM' : '12:30 PM'}`, address })
    setConfirmed(true)
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="booking-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close booking"><X size={19} /></button>
        {confirmed ? (
          <div className="booking-success">
            <div className="success-mark"><Check size={30} /></div>
            <div className="eyebrow">YOU’RE ALL SET</div>
            <h2>Booking requested!</h2>
            <p>We’re finding the right {service.name.toLowerCase()} professional for you. You’ll hear from us shortly.</p>
            <button className="button-primary full-button" onClick={() => { onClose(); onSuccess() }}>View my bookings</button>
          </div>
        ) : (
          <>
            <div className="eyebrow">JUST A FEW DETAILS</div>
            <h2>Book your service</h2>
            <p className="modal-intro">A great local pro is just around the corner.</p>
            <div className="booking-service-summary">
              <div className={`service-icon ${service.tint}`}><IconForService name={service.name} size={20} /></div>
              <div><strong>{service.name}</strong><small>Starts at ₹{service.price}</small></div>
              <span className="summary-rating"><Star size={13} fill="currentColor" /> {service.rating}</span>
            </div>
            <form onSubmit={submit}>
              <label className="field-label">Choose a date</label>
              <div className="date-choices">
                {['Today, Dec 26', 'Tomorrow, Dec 27', 'Mon, Dec 28'].map((item) => <button type="button" key={item} onClick={() => setDate(item)} className={`date-choice ${date === item ? 'selected' : ''}`}><CalendarDays size={15} />{item.split(',')[0]}<small>{item.split(', ')[1]}</small></button>)}
              </div>
              <label className="field-label">Available time slots</label>
              <div className="slot-choices">{slots.map((item) => <button type="button" className={`slot-choice ${slot === item ? 'selected' : ''}`} onClick={() => setSlot(item)} key={item}>{item}</button>)}</div>
              <label className="field-label" htmlFor="booking-address">Service address</label>
              <div className="address-field"><MapPin size={17} /><input id="booking-address" value={address} onChange={(event) => setAddress(event.target.value)} required /></div>
              <div className="booking-total"><span>Service visit fee</span><strong>₹{service.price}</strong></div>
              <button className="button-primary full-button" type="submit">Confirm booking <ArrowRight size={17} /></button>
              <div className="secure-note"><ShieldCheck size={14} /> Free cancellation up to 2 hours before your booking</div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

function ServiceCard({ service, onBook }) {
  return (
    <article className="service-card">
      <div className="service-photo-wrap">
        <img className="service-photo" src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=720&q=80`} alt="" />
        <span className="photo-tag"><ShieldCheck size={12} /> VERIFIED PROS</span>
        <button className="favorite-button" aria-label={`Save ${service.name}`}><Heart size={17} /></button>
      </div>
      <div className="service-card-content">
        <div className="service-card-title"><h3>{service.name}</h3><span className="rating"><Star size={13} fill="currentColor" />{service.rating}<small>({service.reviews})</small></span></div>
        <p>{service.detail}</p>
        <div className="service-card-meta"><span><Clock3 size={14} />{service.duration}</span><span>From <b>₹{service.price}</b></span></div>
        <button className="book-button" onClick={() => onBook(service)}>Book now <ArrowRight size={15} /></button>
      </div>
    </article>
  )
}

export default function CustomerDashboard({ bookings, onBook, onCancel, onRate }) {
  const [tab, setTab] = useState('Explore services')
  const [bookingView, setBookingView] = useState('Upcoming')
  const [category, setCategory] = useState('All services')
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('Chennai')
  const [cityOpen, setCityOpen] = useState(false)
  const [bookingService, setBookingService] = useState(null)
  const [rated, setRated] = useState({})
  const filteredServices = useMemo(() => services.filter((service) => (category === 'All services' || service.name === category) && `${service.name} ${service.detail}`.toLowerCase().includes(search.toLowerCase())), [category, search])
  const customerBookings = bookings.filter((booking) => booking.customer === 'You' || booking.customer === 'Ananya R.')
  const visibleBookings = customerBookings.filter((booking) => {
    if (bookingView === 'Upcoming') return ['Pending', 'Confirmed'].includes(booking.status)
    if (bookingView === 'Active') return booking.status === 'In Progress'
    if (bookingView === 'Past') return ['Completed', 'Declined'].includes(booking.status)
    return true
  })

  function confirmBooking(details) {
    onBook(bookingService, details)
  }

  return (
    <>
      <header className="customer-header">
        <a className="brand" href="#" onClick={(event) => event.preventDefault()}><span className="brand-mark"><span /></span><span>serve<span className="brand-green">ease</span><small>HOME, MADE EASY</small></span></a>
        <div className="location-wrap">
          <button className="location-button" onClick={() => setCityOpen(!cityOpen)}><MapPin size={16} /><span><small>YOUR LOCATION</small>{city}</span><ChevronDown size={15} /></button>
          {cityOpen && <div className="city-menu">{cities.map((place) => <button key={place} onClick={() => { setCity(place); setCityOpen(false) }}>{place}{city === place && <Check size={14} />}</button>)}</div>}
        </div>
        <div className="header-right"><span className="trusted-note"><ShieldCheck size={15} /> Trusted help, right at home</span><button className="avatar-button" aria-label="Your profile">AR</button></div>
      </header>
      <main className="customer-main">
        <section className="customer-hero">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> {city.toUpperCase()}’S NEIGHBORHOOD SERVICE PARTNER</div>
            <h1>Your home, in<br /><em>good hands.</em></h1>
            <p>Thoughtful help for all the little things that make a house feel like home.</p>
            <div className="hero-search"><Search size={19} /><input value={search} onChange={(event) => { setSearch(event.target.value); setTab('Explore services') }} placeholder="What can we help you with today?" /><button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })}>Find a pro <ArrowRight size={16} /></button></div>
            <div className="hero-trust"><div className="trust-avatars"><span>SK</span><span>MP</span><span>JR</span></div><span><b>2,400+</b> happy homes in {city}</span><span className="trust-separator" /><Star size={14} fill="currentColor" /><b>4.9</b><span>average rating</span></div>
          </div>
          <div className="hero-image-area">
            <img className="hero-image" src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85" alt="A calm, welcoming living room" />
            <div className="hero-floating-card"><span className="floating-check"><Check size={16} /></span><span><b>Good hands. Every time.</b><small>Background-checked local pros</small></span></div>
            <div className="hero-image-caption"><span>01 /</span> CARE THAT FEELS CLOSER</div>
          </div>
        </section>
        <div className="customer-content">
          <nav className="customer-tabs" aria-label="Customer pages">
            <button className={tab === 'Explore services' ? 'active' : ''} onClick={() => setTab('Explore services')}>Explore services</button>
            <button className={tab === 'My bookings' ? 'active' : ''} onClick={() => setTab('My bookings')}>My bookings <span className="tab-count">{customerBookings.filter((booking) => !['Completed', 'Declined'].includes(booking.status)).length}</span></button>
          </nav>
          {tab === 'Explore services' ? (
            <>
              <section id="services-section" className="services-section">
                <SectionHeading eyebrow="A LITTLE HELP GOES A LONG WAY" title="What does home need today?" />
                <div className="category-pills">{categories.map((item) => <button key={item} className={`category-pill ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
                {filteredServices.length ? <div className="service-grid">{filteredServices.map((service) => <ServiceCard key={service.id} service={service} onBook={setBookingService} />)}</div> : <div className="empty-state"><Search size={22} /><p>No services match “{search}”. Try another search.</p></div>}
              </section>
              <section className="customer-promise"><div className="promise-icon"><ShieldCheck size={21} /></div><div><b>Good people. Good work. Guaranteed.</b><span>Every ServeEase pro is verified, background-checked and reviewed by your neighbors.</span></div><button onClick={() => setTab('My bookings')}>How it works <ArrowRight size={15} /></button></section>
            </>
          ) : (
            <section className="bookings-section">
              <SectionHeading eyebrow="YOUR HOME, TAKEN CARE OF" title="My bookings" action={<>Book a service <ArrowRight size={15} /></>} onAction={() => setTab('Explore services')} />
              <div className="booking-filters">{['Upcoming', 'Active', 'Past', 'All bookings'].map((item) => <button key={item} className={bookingView === item ? 'selected' : ''} onClick={() => setBookingView(item)}>{item}</button>)}</div>
              {customerBookings.length === 0 ? <div className="empty-state"><CalendarDays size={22} /><p>No bookings yet. Find a local pro to get started.</p></div> : visibleBookings.length === 0 ? <div className="empty-state"><CalendarDays size={22} /><p>No {bookingView.toLowerCase()} bookings right now.</p></div> : <div className="customer-booking-list">{visibleBookings.map((booking) => <article className="customer-booking-card" key={booking.id}><div className={`booking-symbol ${booking.service === 'Plumbing' ? 'blue' : 'green'}`}><IconForService name={booking.service} size={20} /></div><div className="customer-booking-info"><div className="booking-title-row"><h3>{booking.service}</h3><StatusBadge status={booking.status} /></div><span><CalendarDays size={14} />{booking.date} · {booking.slot}</span><span><MapPin size={14} />{booking.address}</span><small>Professional: {booking.provider}</small></div><div className="customer-booking-actions"><strong>₹{booking.amount}</strong>{booking.status === 'Completed' ? <button className="button-outline" onClick={() => setRated({ ...rated, [booking.id]: true })}>{rated[booking.id] ? 'Thanks for rating!' : '☆ Rate service'}</button> : ['Pending', 'Confirmed'].includes(booking.status) ? <button className="cancel-link" onClick={() => onCancel(booking.id)}>Cancel booking</button> : null}</div></article>)}</div>}
            </section>
          )}
        </div>
        <footer className="customer-footer"><span>© 2026 ServeEase</span><span>Thoughtfully local. Always close to home.</span><span>Made with care in Tamil Nadu <span className="footer-heart">♥</span></span></footer>
      </main>
      {bookingService && <BookingModal service={bookingService} city={city} onClose={() => setBookingService(null)} onConfirm={confirmBooking} onSuccess={() => setTab('My bookings')} />}
    </>
  )
}
