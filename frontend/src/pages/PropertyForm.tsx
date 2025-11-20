import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { ImageUpload, MapPicker } from '../components/Property'

interface PropertyFormData {
  title: { fr: string; en: string }
  description: { fr: string; en: string }
  type: string
  status: string
  price: { amount: number; currency: string; period: string }
  location: {
    coordinates: { type: string; coordinates: [number, number] }
    district: string
  }
  features: {
    bedrooms?: number
    bathrooms?: number
    area?: { living?: number; land?: number }
    parking?: number
    pool?: boolean
    garden?: boolean
    furnished?: boolean
    aircon?: boolean
  }
  images: Array<{ url: string; isMain: boolean }>
}

const PropertyForm: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = !!id // Si un ID existe, c'est un mode édition

  const [loading, setLoading] = useState(false)
  const [pageLoading, setPageLoading] = useState(isEdit)
  const [formData, setFormData] = useState<PropertyFormData>({
    title: { fr: '', en: '' },
    description: { fr: '', en: '' },
    type: 'villa',
    status: 'for-sale',
    price: { amount: 0, currency: 'THB', period: 'sale' },
    location: {
      coordinates: { type: 'Point', coordinates: [98.3923, 7.8804] },
      district: '',
    },
    features: {
      pool: false,
      garden: false,
      furnished: false,
      aircon: false,
    },
    images: [{ url: '', isMain: true }],
  })

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/properties/${id}`
        )
        const property = response.data.data

        // Ensure all required fields exist with defaults
        setFormData({
          title: property.title || { fr: '', en: '' },
          description: property.description || { fr: '', en: '' },
          type: property.type || 'villa',
          status: property.status || 'for-sale',
          price: property.price || {
            amount: 0,
            currency: 'THB',
            period: 'sale',
          },
          location: {
            coordinates: property.location?.coordinates || {
              type: 'Point',
              coordinates: [98.3923, 7.8804],
            },
            district: property.location?.district || '',
          },
          features: {
            bedrooms: property.features?.bedrooms,
            bathrooms: property.features?.bathrooms,
            area: property.features?.area || {},
            parking: property.features?.parking,
            pool: property.features?.pool || false,
            garden: property.features?.garden || false,
            furnished: property.features?.furnished || false,
            aircon: property.features?.aircon || false,
          },
          images:
            property.images && property.images.length > 0
              ? property.images
              : [{ url: '', isMain: true }],
        })
      } catch (error) {
        console.error('Error fetching property:', error)
        alert('Erreur lors du chargement de la propriété')
        navigate('/admin')
      } finally {
        setPageLoading(false)
      }
    }

    if (isEdit) {
      fetchProperty()
    } else {
      setPageLoading(false)
    }
  }, [id, isEdit, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      }

      if (isEdit) {
        await axios.put(
          `http://localhost:5000/api/properties/${id}`,
          formData,
          config
        )
        alert('Propriété modifiée avec succès')
      } else {
        await axios.post(
          'http://localhost:5000/api/properties',
          formData,
          config
        )
        alert('Propriété créée avec succès')
      }

      navigate('/admin')
    } catch (error: any) {
      console.error('Error saving property:', error)
      alert(error.response?.data?.error || 'Erreur lors de la sauvegarde')
    } finally {
      setLoading(false)
    }
  }

  if (pageLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <p>Chargement...</p>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <header
        style={{
          backgroundColor: '#2c5282',
          color: 'white',
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h1 style={{ margin: 0 }}>
          {isEdit ? 'Modifier la propriété' : 'Nouvelle propriété'}
        </h1>
        <button
          onClick={() => navigate('/admin')}
          style={{
            padding: '10px 20px',
            backgroundColor: 'transparent',
            border: '2px solid white',
            color: 'white',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          ← Retour
        </button>
      </header>

      <main style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
          }}
        >
          {/* Titres */}
          <h3>Titres</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginBottom: '20px',
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Titre (Français) *
              </label>
              <input
                type="text"
                required
                value={formData.title.fr}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: { ...formData.title, fr: e.target.value },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Titre (English) *
              </label>
              <input
                type="text"
                required
                value={formData.title.en}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: { ...formData.title, en: e.target.value },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
          </div>

          {/* Descriptions */}
          <h3>Descriptions</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginBottom: '20px',
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Description (Français) *
              </label>
              <textarea
                required
                value={formData.description.fr}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: {
                      ...formData.description,
                      fr: e.target.value,
                    },
                  })
                }
                rows={4}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Description (English) *
              </label>
              <textarea
                required
                value={formData.description.en}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: {
                      ...formData.description,
                      en: e.target.value,
                    },
                  })
                }
                rows={4}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
          </div>

          {/* Type et Statut */}
          <h3>Type et Statut</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginBottom: '20px',
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              >
                <option value="villa">Villa</option>
                <option value="condo">Condo</option>
                <option value="apartment">Appartement</option>
                <option value="house">Maison</option>
                <option value="land">Terrain</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Statut *
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              >
                <option value="for-sale">À vendre</option>
                <option value="for-rent">À louer</option>
                <option value="sold">Vendu</option>
                <option value="rented">Loué</option>
              </select>
            </div>
          </div>

          {/* Prix */}
          <h3>Prix</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr',
              gap: '15px',
              marginBottom: '20px',
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Montant *
              </label>
              <input
                type="number"
                required
                value={formData.price.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: {
                      ...formData.price,
                      amount: parseInt(e.target.value),
                    },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Devise
              </label>
              <select
                value={formData.price.currency}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: { ...formData.price, currency: e.target.value },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              >
                <option value="THB">THB</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Période
              </label>
              <select
                value={formData.price.period}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: { ...formData.price, period: e.target.value },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              >
                <option value="sale">Vente</option>
                <option value="month">Par mois</option>
                <option value="year">Par an</option>
              </select>
            </div>
          </div>

          {/* Localisation */}
          <h3>Localisation</h3>
          <div style={{ marginBottom: '20px' }}>
            <div style={{ marginBottom: '15px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                District *
              </label>
              <input
                type="text"
                required
                value={formData.location.district}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    location: {
                      ...formData.location,
                      district: e.target.value,
                    },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
                placeholder="Patong, Kata, etc."
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '10px',
                  fontWeight: 'bold',
                }}
              >
                Position sur la carte *
              </label>
              <MapPicker
                position={[
                  formData.location.coordinates.coordinates[1], // latitude
                  formData.location.coordinates.coordinates[0], // longitude
                ]}
                onPositionChange={(lat, lng) => {
                  setFormData({
                    ...formData,
                    location: {
                      ...formData.location,
                      coordinates: {
                        ...formData.location.coordinates,
                        coordinates: [lng, lat], // [longitude, latitude] for MongoDB
                      },
                    },
                  })
                }}
              />
            </div>
          </div>

          {/* Caractéristiques */}
          <h3>Caractéristiques</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '15px',
              marginBottom: '20px',
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Chambres
              </label>
              <input
                type="number"
                value={formData.features.bedrooms || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    features: {
                      ...formData.features,
                      bedrooms: parseInt(e.target.value) || undefined,
                    },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Salles de bain
              </label>
              <input
                type="number"
                value={formData.features.bathrooms || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    features: {
                      ...formData.features,
                      bathrooms: parseInt(e.target.value) || undefined,
                    },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Surface (m²)
              </label>
              <input
                type="number"
                value={formData.features.area?.living || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    features: {
                      ...formData.features,
                      area: {
                        ...formData.features.area,
                        living: parseInt(e.target.value) || undefined,
                      },
                    },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontWeight: 'bold',
                }}
              >
                Terrain (m²)
              </label>
              <input
                type="number"
                value={formData.features.area?.land || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    features: {
                      ...formData.features,
                      area: {
                        ...formData.features.area,
                        land: parseInt(e.target.value) || undefined,
                      },
                    },
                  })
                }
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}
              />
            </div>
          </div>

          {/* Options */}
          <h3>Options</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '15px',
              marginBottom: '20px',
            }}
          >
            {['pool', 'garden', 'furnished', 'aircon'].map((feature) => (
              <label
                key={feature}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <input
                  type="checkbox"
                  checked={
                    (formData.features[
                      feature as keyof typeof formData.features
                    ] as boolean) || false
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      features: {
                        ...formData.features,
                        [feature]: e.target.checked,
                      },
                    })
                  }
                />
                <span>
                  {feature === 'pool'
                    ? 'Piscine'
                    : feature === 'garden'
                    ? 'Jardin'
                    : feature === 'furnished'
                    ? 'Meublé'
                    : 'Climatisation'}
                </span>
              </label>
            ))}
          </div>

          {/* Images */}
          <h3>Images</h3>
          <div style={{ marginBottom: '20px' }}>
            {formData.images.map((image, index) => (
              <div
                key={index}
                style={{
                  marginBottom: '15px',
                  padding: '15px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: image.isMain ? '#e3f2fd' : 'white',
                }}
              >
                <div style={{ marginBottom: '10px' }}>
                  <label
                    style={{
                      display: 'block',
                      marginBottom: '5px',
                      fontWeight: 'bold',
                    }}
                  >
                    Image {index + 1} {image.isMain && '(Principale)'}
                  </label>

                  <ImageUpload
                    currentImageUrl={image.url}
                    onUploadSuccess={(url) => {
                      const newImages = [...formData.images]
                      newImages[index].url = url
                      setFormData({ ...formData, images: newImages })
                    }}
                  />

                  <div style={{ marginTop: '10px' }}>
                    <label
                      style={{
                        display: 'block',
                        marginBottom: '5px',
                        fontSize: '0.9rem',
                      }}
                    >
                      Ou entrez une URL :
                    </label>
                    <input
                      type="url"
                      value={image.url}
                      onChange={(e) => {
                        const newImages = [...formData.images]
                        newImages[index].url = e.target.value
                        setFormData({ ...formData, images: newImages })
                      }}
                      style={{
                        width: '100%',
                        padding: '8px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.9rem',
                      }}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>

                <div
                  style={{ marginTop: '10px', display: 'flex', gap: '10px' }}
                >
                  {!image.isMain && (
                    <button
                      type="button"
                      onClick={() => {
                        const newImages = formData.images.map((img, i) => ({
                          ...img,
                          isMain: i === index,
                        }))
                        setFormData({ ...formData, images: newImages })
                      }}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#2c5282',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                      }}
                    >
                      Définir comme principale
                    </button>
                  )}

                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const newImages = [...formData.images]
                        ;[newImages[index], newImages[index - 1]] = [
                          newImages[index - 1],
                          newImages[index],
                        ]
                        setFormData({ ...formData, images: newImages })
                      }}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                      }}
                    >
                      ↑ Monter
                    </button>
                  )}

                  {index < formData.images.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const newImages = [...formData.images]
                        ;[newImages[index], newImages[index + 1]] = [
                          newImages[index + 1],
                          newImages[index],
                        ]
                        setFormData({ ...formData, images: newImages })
                      }}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                      }}
                    >
                      ↓ Descendre
                    </button>
                  )}

                  {formData.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (image.isMain && formData.images.length > 1) {
                          alert(
                            "Vous ne pouvez pas supprimer l'image principale. Définissez d'abord une autre image comme principale."
                          )
                          return
                        }
                        const newImages = formData.images.filter(
                          (_, i) => i !== index
                        )
                        setFormData({ ...formData, images: newImages })
                      }}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                      }}
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => {
                setFormData({
                  ...formData,
                  images: [...formData.images, { url: '', isMain: false }],
                })
              }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              + Ajouter une image
            </button>
          </div>

          {/* Buttons */}
          <div
            style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}
          >
            <button
              type="button"
              onClick={() => navigate('/admin')}
              style={{
                padding: '12px 24px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '12px 24px',
                backgroundColor: loading ? '#ccc' : '#2c5282',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
              }}
            >
              {loading ? 'Enregistrement...' : isEdit ? 'Modifier' : 'Créer'}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default PropertyForm
