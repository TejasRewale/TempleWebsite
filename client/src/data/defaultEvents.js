export const defaultEvents = [
	{
		id: 'e1',
		title: 'Diwali Maha Aarti',
		date: '2025-11-01',
		summary: 'Grand Lakshmi puja followed by community dinner and lighting.',
		details: 'Join us for an immersive Diwali experience with Lakshmi puja, traditional bhajans, diya lighting, and community dinner.',
		image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=1600&auto=format&fit=crop',
	},
	{
		id: 'e2',
		title: 'Navratri Garba Nights',
		date: '2025-10-05',
		summary: 'Nine vibrant nights celebrating the divine feminine.',
		details: 'Each night features traditional Garba, devotional music, and food stalls celebrating the spirit of Navratri.',
		image: 'https://images.unsplash.com/photo-1501117716987-c8e8430a7981?q=80&w=1600&auto=format&fit=crop',
	},
	{
		id: 'e3',
		title: 'Annual Health & Wellness Camp',
		date: '2025-09-30',
		summary: 'Free medical camp with specialist consultations and labs.',
		details: 'Volunteer doctors offer full-body checkups, yoga sessions, and holistic counseling to support community wellbeing.',
		image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop',
	},
	{
		id: 'e4',
		title: 'Rath Yatra Festival',
		date: '2025-07-14',
		summary: 'Procession of the deities with live chanting and percussion.',
		details: 'Witness the chariots of Lord Jagannath, Balabhadra, and Subhadra rolling through the neighborhood with thousands of devotees.',
		image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop',
	},
	{
		id: 'e5',
		title: 'Guru Purnima Satsang',
		date: '2025-07-21',
		summary: 'Guided meditation, discourse, and guru vandana ceremony.',
		details: 'A serene evening with mantra chanting, wisdom talks from resident monks, and blessings from revered gurus.',
		image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop',
	},
	{
		id: 'e6',
		title: 'Cultural Heritage Weekend',
		date: '2025-08-18',
		summary: 'Classical dance, bhajan concerts, and artisan exhibits.',
		details: 'A two-day festival spotlighting classical art forms, temple cuisine pop-ups, and exhibits from local artisans.',
		image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
	},
]

export function findDefaultEventById(id) {
	return defaultEvents.find(ev => String(ev.id) === String(id))
}


