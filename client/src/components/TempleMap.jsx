import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Approximate coordinates for TaleKante, Ratnagiri
const templePosition = [16.99, 73.30]

const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

function FlyToLocation({ position }) {
  const map = useMap()
  useEffect(() => {
    if (position) {
      map.flyTo(position, 15, { duration: 1.2 })
    }
  }, [position, map])
  return null
}

export default function TempleMap() {
  const [searchText, setSearchText] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const directionsUrl = useMemo(() => {
    if (!searchResult) return null
    const [lat, lon] = searchResult.position
    return `https://www.openstreetmap.org/directions?engine=graphhopper_car&route=${templePosition[0]},${templePosition[1]};${lat},${lon}`
  }, [searchResult])

  async function handleSearch(e) {
    e.preventDefault()
    if (!searchText.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchText)}&limit=1`)
      const data = await res.json()
      if (data.length === 0) {
        setError('Place not found. Try another name.')
        setSearchResult(null)
      } else {
        const place = data[0]
        setSearchResult({
          displayName: place.display_name,
          position: [Number(place.lat), Number(place.lon)]
        })
      }
    } catch {
      setError('Unable to search right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="map-card">
      <form className="map-search" onSubmit={handleSearch}>
        <input 
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
          placeholder="Search a place or landmark"
        />
        <button className="btn secondary" type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
      {error && <p className="error-message" style={{ marginBottom: '12px' }}>{error}</p>}
      <MapContainer center={templePosition} zoom={15} scrollWheelZoom className="map-view">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={templePosition} icon={markerIcon}>
          <Popup>
            Vitthal Rakhumai Mandir<br />
            RewaleWadi, TaleKante, Ratnagiri-415612
          </Popup>
        </Marker>
        {searchResult && (
          <>
            <Marker position={searchResult.position} icon={markerIcon}>
              <Popup>{searchResult.displayName}</Popup>
            </Marker>
            <FlyToLocation position={searchResult.position} />
          </>
        )}
      </MapContainer>
      {searchResult && directionsUrl && (
        <div className="map-directions">
          <p>Directions to: <strong>{searchResult.displayName.split(',')[0]}</strong></p>
          <a className="btn" href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Open Directions in OpenStreetMap
          </a>
        </div>
      )}
    </div>
  )
}

