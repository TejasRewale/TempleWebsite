import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'
import 'leaflet/dist/leaflet.css'
import './leafletFix'



const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', async lazy() { const m = await import('./pages/Home.jsx'); return { Component: m.default } } },
      { path: '/about', async lazy() { const m = await import('./pages/About.jsx'); return { Component: m.default } } },
      { path: '/about/temple', async lazy() { const m = await import('./pages/AboutTemple.jsx'); return { Component: m.default } } },
      { path: '/about/old-style-building', async lazy() { const m = await import('./pages/OldStyleBuilding.jsx'); return { Component: m.default } } },
      { path: '/about/prayer-room', async lazy() { const m = await import('./pages/PrayerRoom.jsx'); return { Component: m.default } } },
      { path: '/about/garden', async lazy() { const m = await import('./pages/TempleGarden.jsx'); return { Component: m.default } } },
      { path: '/about/old-records', async lazy() { const m = await import('./pages/OldRecords.jsx'); return { Component: m.default } } },
      { path: '/about/shree-idol', async lazy() { const m = await import('./pages/ShreeIdol.jsx'); return { Component: m.default } } },
      { path: '/about/pooja-details', async lazy() { const m = await import('./pages/PoojaDetails.jsx'); return { Component: m.default } } },
      { path: '/pooja/archana', async lazy() { const m = await import('./pages/ArchanaDetails.jsx'); return { Component: m.default } } },
      { path: '/pooja/annadan', async lazy() { const m = await import('./pages/AnnadanDetails.jsx'); return { Component: m.default } } },
      { path: '/pooja/bhajan-seva', async lazy() { const m = await import('./pages/BhajanSevaDetails.jsx'); return { Component: m.default } } },
      { path: '/about/temple-schedule', async lazy() { const m = await import('./pages/TempleSchedule.jsx'); return { Component: m.default } } },
      { path: '/contact', async lazy() { const m = await import('./pages/Contact.jsx'); return { Component: m.default } } },
      { path: '/donation', async lazy() { const m = await import('./pages/Donation.jsx'); return { Component: m.default } } },
      { path: '/donation/daily-pooja', async lazy() { const m = await import('./pages/DailyPoojaDonation.jsx'); return { Component: m.default } } },
      { path: '/donation/meals', async lazy() { const m = await import('./pages/MealsDonation.jsx'); return { Component: m.default } } },
      { path: '/donation/learning', async lazy() { const m = await import('./pages/LearningDonation.jsx'); return { Component: m.default } } },
      { path: '/donation/care', async lazy() { const m = await import('./pages/CareDonation.jsx'); return { Component: m.default } } },
      { path: '/donation/payment', async lazy() { const m = await import('./pages/DonationPayment.jsx'); return { Component: m.default } } },
      { path: '/donation/success', async lazy() { const m = await import('./pages/DonationSuccess.jsx'); return { Component: m.default } } },
      { path: '/committee', async lazy() { const m = await import('./pages/Committee.jsx'); return { Component: m.default } } },
      { path: '/events', async lazy() { const m = await import('./pages/Events.jsx'); return { Component: m.default } } },
      { path: '/events/:id', async lazy() { const m = await import('./pages/EventDetails.jsx'); return { Component: m.default } } },
      { path: '/super-admin', async lazy() { const m = await import('./pages/SuperAdmin.jsx'); return { Component: m.default } } },
    ]
  },
  {
    path: '/admin',
    async lazy() { const m = await import('./pages/Admin.jsx'); return { Component: m.default } }
  }
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)



