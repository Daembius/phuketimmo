import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';
import { useProperty } from '../hooks/useProperty';
import { getPropertyTitle, getPropertyDescription, formatPrice, getLeafletCoordinates, getMainImage } from '../utils/propertyUtils';

const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { property, loading, error } = useProperty(id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>{t('common.loading')}</p>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>{error || 'Property not found'}</p>
        <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 20px' }}>
          {t('nav.home')}
        </button>
      </div>
    );
  }

  const mainImage = getMainImage(property);
  const position: LatLngExpression = getLeafletCoordinates(property);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <header style={{ 
        padding: '20px', 
        backgroundColor: '#2c5282', 
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <button 
          onClick={() => navigate('/')}
          style={{
            backgroundColor: 'transparent',
            border: '2px solid white',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← {t('nav.home')}
        </button>
        <h1 style={{ margin: 0 }}>Phuket Immo</h1>
        <div style={{ width: '100px' }}></div>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {/* Image Gallery */}
        <div style={{ marginBottom: '30px' }}>
          {property.images && property.images.length > 0 ? (
            <>
              <img
                src={property.images[currentImageIndex]?.url || mainImage}
                alt={getPropertyTitle(property, i18n.language)}
                style={{ 
                  width: '100%', 
                  height: '500px', 
                  objectFit: 'cover', 
                  borderRadius: '8px',
                  marginBottom: '10px'
                }}
              />
              {property.images.length > 1 && (
                <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px' }}>
                  {property.images.map((img, index) => (
                    <img
                      key={index}
                      src={img.url}
                      alt={`${getPropertyTitle(property, i18n.language)} ${index + 1}`}
                      onClick={() => setCurrentImageIndex(index)}
                      style={{
                        width: '120px',
                        height: '90px',
                        objectFit: 'cover',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        border: currentImageIndex === index ? '3px solid #2c5282' : '2px solid #ddd',
                        flexShrink: 0
                      }}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div style={{ 
              width: '100%', 
              height: '500px', 
              backgroundColor: '#f0f0f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              marginBottom: '10px'
            }}>
              <p style={{ color: '#999' }}>Aucune image disponible</p>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          {/* Main Content */}
          <div>
            {/* Title and Price */}
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', marginBottom: '20px' }}>
              <h1 style={{ margin: '0 0 10px 0', fontSize: '2rem' }}>{getPropertyTitle(property, i18n.language)}</h1>
              <p style={{ color: '#666', margin: '0 0 20px 0', fontSize: '1.1rem' }}>
                📍 {property.location.district}
              </p>
              <div style={{ 
                fontSize: '2rem', 
                fontWeight: 'bold', 
                color: '#2c5282',
                marginBottom: '10px'
              }}>
                {formatPrice(property.price, t)}
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <span style={{ 
                  padding: '5px 15px', 
                  backgroundColor: '#e3f2fd', 
                  borderRadius: '20px',
                  fontSize: '0.9rem'
                }}>
                  {t(`property.${property.type}`)}
                </span>
                <span style={{ 
                  padding: '5px 15px', 
                  backgroundColor: property.status === 'for-sale' ? '#e8f5e9' : '#fff3e0', 
                  borderRadius: '20px',
                  fontSize: '0.9rem'
                }}>
                  {t(`status.${property.status}`)}
                </span>
              </div>
            </div>

            {/* Features */}
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', marginBottom: '20px' }}>
              <h2 style={{ marginTop: 0 }}>{t('features.bedrooms')}</h2>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
                gap: '15px' 
              }}>
                {property.features.bedrooms && (
                  <div>
                    <strong>🛏️ {t('features.bedrooms')}</strong>
                    <p style={{ margin: '5px 0 0 0' }}>{property.features.bedrooms}</p>
                  </div>
                )}
                {property.features.bathrooms && (
                  <div>
                    <strong>🚿 {t('features.bathrooms')}</strong>
                    <p style={{ margin: '5px 0 0 0' }}>{property.features.bathrooms}</p>
                  </div>
                )}
                {property.features.area?.living && (
                  <div>
                    <strong>📐 {t('features.area')}</strong>
                    <p style={{ margin: '5px 0 0 0' }}>{property.features.area.living} {t('units.sqm')}</p>
                  </div>
                )}
                {property.features.area?.land && (
                  <div>
                    <strong>🌳 Terrain</strong>
                    <p style={{ margin: '5px 0 0 0' }}>{property.features.area.land} {t('units.sqm')}</p>
                  </div>
                )}
                {property.features.parking && (
                  <div>
                    <strong>🚗 {t('features.parking')}</strong>
                    <p style={{ margin: '5px 0 0 0' }}>{property.features.parking}</p>
                  </div>
                )}
              </div>
              
              <div style={{ marginTop: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                {property.features.pool && (
                  <span style={{ padding: '8px 16px', backgroundColor: '#e3f2fd', borderRadius: '20px' }}>
                    🏊 {t('features.pool')}
                  </span>
                )}
                {property.features.garden && (
                  <span style={{ padding: '8px 16px', backgroundColor: '#e8f5e9', borderRadius: '20px' }}>
                    🌺 {t('features.garden')}
                  </span>
                )}
                {property.features.furnished && (
                  <span style={{ padding: '8px 16px', backgroundColor: '#fff3e0', borderRadius: '20px' }}>
                    🛋️ {t('features.furnished')}
                  </span>
                )}
                {property.features.aircon && (
                  <span style={{ padding: '8px 16px', backgroundColor: '#f3e5f5', borderRadius: '20px' }}>
                    ❄️ {t('features.aircon')}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', marginBottom: '20px' }}>
              <h2 style={{ marginTop: 0 }}>Description</h2>
              <p style={{ lineHeight: '1.8', color: '#333' }}>{getPropertyDescription(property, i18n.language)}</p>
            </div>

            {/* Map */}
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px' }}>
              <h2 style={{ marginTop: 0 }}>{t('common.location')}</h2>
              <MapContainer
                center={position}
                zoom={15}
                style={{ height: '300px', width: '100%', borderRadius: '8px' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position} />
              </MapContainer>
            </div>
          </div>

          {/* Sidebar - Contact */}
          <div>
            <div style={{ 
              backgroundColor: 'white', 
              padding: '30px', 
              borderRadius: '8px',
              position: 'sticky',
              top: '20px'
            }}>
              <h2 style={{ marginTop: 0 }}>{t('common.contact')}</h2>
              {property.agent ? (
                <div>
                  <p><strong>Agent:</strong> {property.agent.name}</p>
                  <p><strong>📞</strong> {property.agent.phone}</p>
                  <p><strong>📧</strong> {property.agent.email}</p>
                </div>
              ) : (
                <div>
                  <p><strong>📞 Téléphone:</strong> +66 XX XXX XXXX</p>
                  <p><strong>📧 Email:</strong> contact@phuketimmo.com</p>
                </div>
              )}
              
              <button style={{
                width: '100%',
                padding: '15px',
                backgroundColor: '#2c5282',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1.1rem',
                marginTop: '20px'
              }}>
                {t('common.contact')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
