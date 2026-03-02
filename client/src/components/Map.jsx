import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

const Map = () => {
  const position = [17.06610415065132, 73.45642411292955]

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=17.06610415065132, 73.45642411292955`

  return (
    <>
      <MapContainer
        center={position}
        zoom={17}
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution="&copy; OpenStreetMap & CARTO"
        />

        <Marker position={position}>
          <Popup>
            Temple Location <br />
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
              Get Directions
            </a>
          </Popup>
        </Marker>
      </MapContainer>

      <div style={{ marginTop: '10px' }}>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          📍 Get Directions
        </a>
      </div>
    </>
  )
}

export default Map
