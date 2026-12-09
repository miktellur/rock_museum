
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Tooltip,
} from 'react-leaflet'

import { cities } from '../../data/cities'
import type { City } from '../../data/cities'

interface MapViewProps {
  activeEra: number
  year: string
  onCitySelect: (city: City) => void
  selectedCityId: string | null
}

function MapView({
  activeEra,
  year,
  onCitySelect,
  selectedCityId,
}: MapViewProps) {

  const visibleCities = cities.filter(
    (city) => city.activeFrom <= activeEra
  )

  return (
    <div className="map-placeholder map-view">

      <MapContainer
        center={[57, 65]}
        zoom={3}
        minZoom={2}
        maxZoom={7}
        scrollWheelZoom={false}
        className="leaflet-map"
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {visibleCities.map((city) => (
          <CircleMarker
            key={city.id}
            center={city.coordinates}
            radius={selectedCityId === city.id ? 10 : 7}
            eventHandlers={{
              click: () => onCitySelect(city),
            }}
            pathOptions={{
              color: selectedCityId === city.id
                ? '#ffffff'
                : '#5A90BF',
              fillColor: '#eaeaea',
              fillOpacity: 1,
              weight: 2,
            }}
          >

            <Tooltip
              direction="top"
              offset={[0, -8]}
              permanent
            >
              {city.name}
            </Tooltip>

            <Popup>
              <div className="city-popup">
                <strong>{city.name}</strong>
                <p>{city.description}</p>
              </div>
            </Popup>

          </CircleMarker>
        ))}

      </MapContainer>

      <div className="map-caption">
        ИСТОРИЧЕСКАЯ КАРТА / {year}
      </div>

    </div>
  )
}

export default MapView
