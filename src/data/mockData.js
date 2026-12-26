export const services = [
  { id: 'plumbing', name: 'Plumbing', detail: 'Leaks, taps & fittings', price: 399, rating: '4.9', reviews: '2.4k', duration: '45–60 min', icon: 'Droplets', tint: 'blue', image: 'photo-1607472586893-edb57bdc0e39' },
  { id: 'electrical', name: 'Electrical', detail: 'Repairs & installations', price: 349, rating: '4.8', reviews: '1.8k', duration: '30–45 min', icon: 'Zap', tint: 'amber', image: 'photo-1621905251189-08b45d6a269e' },
  { id: 'cleaning', name: 'Home Cleaning', detail: 'A little more breathing room', price: 799, rating: '4.9', reviews: '3.1k', duration: '2–3 hours', icon: 'Sparkles', tint: 'purple', image: 'photo-1581578731548-c64695cc6952' },
  { id: 'ac', name: 'AC Repair', detail: 'Cool comfort, sorted', price: 499, rating: '4.7', reviews: '956', duration: '60–90 min', icon: 'Wind', tint: 'cyan', image: 'photo-1581092160562-40aa08e78837' },
  { id: 'salon', name: 'Salon at Home', detail: 'A little self-care, your way', price: 599, rating: '4.9', reviews: '1.2k', duration: '60 min', icon: 'Scissors', tint: 'rose', image: 'photo-1560066984-138dadb4c035' },
  { id: 'painting', name: 'Painting', detail: 'Refresh your favorite space', price: 999, rating: '4.8', reviews: '742', duration: '2–4 hours', icon: 'Paintbrush', tint: 'orange', image: 'photo-1562259949-e8e7689d7828' },
]

export const initialBookings = [
  { id: 'SE-2043', service: 'Plumbing', customer: 'Naveen T.', phone: '+91 98402 45009', provider: 'Karthik M.', date: 'Today', slot: '8:00 AM – 9:00 AM', address: 'Mylapore, Chennai', amount: 850, status: 'Completed', created: 'Today, 8:02 AM' },
  { id: 'SE-2042', service: 'Electrical', customer: 'Ananya R.', phone: '+91 98401 22334', provider: 'Karthik M.', date: 'Dec 20', slot: '11:00 AM – 12:00 PM', address: 'Adyar, Chennai', amount: 349, status: 'Completed', created: 'Dec 19, 6:30 PM' },
  { id: 'SE-2048', service: 'AC Repair', customer: 'Ananya R.', phone: '+91 98401 22334', provider: 'Karthik M.', date: 'Today', slot: '10:30 AM – 12:00 PM', address: 'Adyar, Chennai', amount: 499, status: 'Confirmed', created: 'Today, 9:12 AM' },
  { id: 'SE-2047', service: 'Home Cleaning', customer: 'Rahul S.', phone: '+91 98765 01928', provider: 'Meena P.', date: 'Today', slot: '2:00 PM – 4:00 PM', address: 'RS Puram, Coimbatore', amount: 1199, status: 'Pending', created: 'Today, 8:44 AM' },
  { id: 'SE-2046', service: 'Plumbing', customer: 'Divya K.', phone: '+91 90031 45678', provider: 'Senthil V.', date: 'Tomorrow', slot: '9:00 AM – 10:00 AM', address: 'Velachery, Chennai', amount: 399, status: 'In Progress', created: 'Yesterday, 6:15 PM' },
  { id: 'SE-2045', service: 'Electrical', customer: 'Arjun P.', phone: '+91 99442 11003', provider: 'Unassigned', date: 'Dec 28', slot: '11:00 AM – 12:00 PM', address: 'Peelamedu, Coimbatore', amount: 349, status: 'Pending', created: 'Yesterday, 4:05 PM' },
  { id: 'SE-2044', service: 'Salon at Home', customer: 'Priya N.', phone: '+91 97908 32323', provider: 'Lakshmi R.', date: 'Dec 24', slot: '4:00 PM – 5:00 PM', address: 'T. Nagar, Chennai', amount: 899, status: 'Completed', created: 'Dec 23, 11:30 AM' },
]

export const initialProviders = [
  { id: 'VP-1092', name: 'Suresh Kumar', skill: 'Electrician · 6 years', location: 'Coimbatore', documents: 'ID + license', initials: 'SK', color: 'amber' },
  { id: 'VP-1091', name: 'Jaya Lakshmi', skill: 'Home cleaning · 4 years', location: 'Chennai', documents: 'ID + address proof', initials: 'JL', color: 'rose' },
  { id: 'VP-1090', name: 'Praveen Raj', skill: 'AC technician · 8 years', location: 'Chennai', documents: 'ID + certification', initials: 'PR', color: 'blue' },
]

export const initialUsers = [
  { id: 'CU-3021', name: 'Ananya Raman', email: 'ananya.r@email.com', role: 'Customer', city: 'Chennai', joined: 'Oct 12, 2024', active: true },
  { id: 'VP-1088', name: 'Karthik Mani', email: 'karthik.m@email.com', role: 'Provider', city: 'Chennai', joined: 'Oct 08, 2024', active: true },
  { id: 'CU-3019', name: 'Rahul Subramanian', email: 'rahul.s@email.com', role: 'Customer', city: 'Coimbatore', joined: 'Oct 06, 2024', active: true },
]
