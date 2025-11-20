import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useProperties } from '../hooks/useProperties'
import { authService } from '../api/auth'
import { propertyService } from '../api/properties'
import { getPropertyTitle, formatPrice } from '../utils/propertyUtils'

const Admin: React.FC = () => {
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()
  const { properties, loading, refetch } = useProperties()
  const user = authService.getCurrentUser()

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  const handleDelete = async (id: string) => {
    if (
      !window.confirm('Êtes-vous sûr de vouloir supprimer cette propriété ?')
    ) {
      return
    }

    try {
      await propertyService.delete(id)
      refetch()
      alert('Propriété supprimée avec succès')
    } catch (error) {
      console.error('Error deleting property:', error)
      alert('Erreur lors de la suppression')
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Header */}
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
        <div>
          <h1 style={{ margin: 0 }}>Phuket Immo - Administration</h1>
          {user && (
            <p style={{ margin: '5px 0 0 0', opacity: 0.9 }}>
              Bienvenue, {user.username}
            </p>
          )}
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '10px 20px',
              backgroundColor: 'transparent',
              border: '2px solid white',
              color: 'white',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Voir le site
          </button>
          <button
            onClick={() => navigate('/admin/change-password')}
            style={{
              padding: '10px 20px',
              backgroundColor: 'transparent',
              border: '2px solid white',
              color: 'white',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            🔒 Mot de passe
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              backgroundColor: '#c33',
              border: 'none',
              color: 'white',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Déconnexion
          </button>
        </div>
      </header>

      <main style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
        {/* Actions */}
        <div
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2 style={{ margin: 0 }}>
            Gestion des propriétés ({properties.length})
          </h2>
          <button
            onClick={() => navigate('/admin/property/new')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#2c5282',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold',
            }}
          >
            + Ajouter une propriété
          </button>
        </div>

        {/* Properties List */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p>Chargement...</p>
          </div>
        ) : properties.length === 0 ? (
          <div
            style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '8px',
              textAlign: 'center',
            }}
          >
            <p>Aucune propriété. Commencez par en ajouter une !</p>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th
                    style={{
                      padding: '15px',
                      textAlign: 'left',
                      borderBottom: '2px solid #dee2e6',
                    }}
                  >
                    Titre
                  </th>
                  <th
                    style={{
                      padding: '15px',
                      textAlign: 'left',
                      borderBottom: '2px solid #dee2e6',
                    }}
                  >
                    Type
                  </th>
                  <th
                    style={{
                      padding: '15px',
                      textAlign: 'left',
                      borderBottom: '2px solid #dee2e6',
                    }}
                  >
                    Statut
                  </th>
                  <th
                    style={{
                      padding: '15px',
                      textAlign: 'left',
                      borderBottom: '2px solid #dee2e6',
                    }}
                  >
                    Prix
                  </th>
                  <th
                    style={{
                      padding: '15px',
                      textAlign: 'left',
                      borderBottom: '2px solid #dee2e6',
                    }}
                  >
                    Localisation
                  </th>
                  <th
                    style={{
                      padding: '15px',
                      textAlign: 'center',
                      borderBottom: '2px solid #dee2e6',
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => (
                  <tr
                    key={property._id}
                    style={{ borderBottom: '1px solid #dee2e6' }}
                  >
                    <td style={{ padding: '15px' }}>
                      <strong>
                        {getPropertyTitle(property, i18n.language)}
                      </strong>
                      {property.features.bedrooms && (
                        <div
                          style={{
                            fontSize: '0.9rem',
                            color: '#666',
                            marginTop: '5px',
                          }}
                        >
                          {property.features.bedrooms} chambres
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '15px' }}>
                      <span
                        style={{
                          padding: '4px 12px',
                          backgroundColor: '#e3f2fd',
                          borderRadius: '12px',
                          fontSize: '0.85rem',
                        }}
                      >
                        {t(`property.${property.type}`)}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <span
                        style={{
                          padding: '4px 12px',
                          backgroundColor:
                            property.status === 'for-sale'
                              ? '#e8f5e9'
                              : '#fff3e0',
                          borderRadius: '12px',
                          fontSize: '0.85rem',
                        }}
                      >
                        {t(`status.${property.status}`)}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: '15px',
                        fontWeight: 'bold',
                        color: '#2c5282',
                      }}
                    >
                      {formatPrice(property.price, t)}
                    </td>
                    <td style={{ padding: '15px' }}>
                      📍 {property.location.district}
                    </td>
                    <td style={{ padding: '15px', textAlign: 'center' }}>
                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          justifyContent: 'center',
                        }}
                      >
                        <button
                          onClick={() => navigate(`/property/${property._id}`)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#17a2b8',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                          }}
                        >
                          Voir
                        </button>
                        <button
                          onClick={() =>
                            navigate(`/admin/property/edit/${property._id}`)
                          }
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#ffc107',
                            color: '#333',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                          }}
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => handleDelete(property._id)}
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
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}

export default Admin
