import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Icon, LatLngExpression } from 'leaflet'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useProperties } from '../../hooks/useProperties'
import {
  getPropertyTitle,
  formatPrice,
  getLeafletCoordinates,
} from '../../utils/propertyUtils'
import { Property, PropertyImage } from '../../types/Property'

// Fix for default markers in react-leaflet
delete (Icon.Default.prototype as any)._getIconUrl
Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
})

interface PhuketMapProps {
  filters?: {
    type?: string
    status?: string
    minPrice?: number
    maxPrice?: number
    bedrooms?: number
    district?: string
  }
}

const PhuketMap: React.FC<PhuketMapProps> = ({ filters }) => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { properties, loading, error } = useProperties(filters)

  // Phuket center coordinates
  const phuketCenter: LatLngExpression = [7.8804, 98.3923]

  if (loading) {
    return (
      <div className="map-loading">
        <p>{t('common.loading')}</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="map-error">
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div className="phuket-map">
      <MapContainer
        center={phuketCenter}
        zoom={11}
        style={{ height: '600px', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {properties.map((property: Property) => (
          <Marker key={property._id} position={getLeafletCoordinates(property)}>
            <Popup maxWidth={300}>
              <div className="property-popup">
                {property.images.find((img: PropertyImage) => img.isMain) && (
                  <img
                    src={
                      property.images.find((img: PropertyImage) => img.isMain)
                        ?.url
                    }
                    alt={getPropertyTitle(property, i18n.language)}
                    style={{
                      width: '100%',
                      height: '150px',
                      objectFit: 'cover',
                      marginBottom: '10px',
                    }}
                  />
                )}

                <h3 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>
                  {getPropertyTitle(property, i18n.language)}
                </h3>

                <p
                  style={{
                    margin: '0 0 8px 0',
                    fontSize: '14px',
                    color: '#666',
                  }}
                >
                  {t(`property.${property.type}`)} •{' '}
                  {t(`status.${property.status}`)}
                </p>

                <p
                  style={{
                    margin: '0 0 8px 0',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#2c5282',
                  }}
                >
                  {formatPrice(property.price, t)}
                </p>

                {property.features.bedrooms && (
                  <p style={{ margin: '0 0 4px 0', fontSize: '14px' }}>
                    {property.features.bedrooms} {t('features.bedrooms')}
                    {property.features.bathrooms &&
                      ` • ${property.features.bathrooms} ${t(
                        'features.bathrooms'
                      )}`}
                  </p>
                )}

                {property.features.area?.living && (
                  <p style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
                    {property.features.area.living} {t('units.sqm')}
                  </p>
                )}

                <p
                  style={{
                    margin: '0 0 8px 0',
                    fontSize: '12px',
                    color: '#888',
                  }}
                >
                  📍 {property.location.district}
                </p>

                <button
                  style={{
                    backgroundColor: '#2c5282',
                    color: 'white',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                  onClick={() => navigate(`/property/${property._id}`)}
                >
                  {t('common.details')}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div
        className="map-info"
        style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}
      >
        {properties.length} {t('nav.properties').toLowerCase()}{' '}
        {t('common.loading').replace('...', '')}
      </div>
    </div>
  )
}

export default PhuketMap
