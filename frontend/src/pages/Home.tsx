import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import PhuketMap from '../components/PhuketMap';
import PropertyFilters from '../components/PropertyFilters';
import LanguageToggle from '../components/LanguageToggle';

interface Filters {
  type?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  district?: string;
}

const Home: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [filters, setFilters] = useState<Filters>({});

  return (
    <div className="App">
      <header style={{ 
        padding: '20px', 
        backgroundColor: '#2c5282', 
        color: 'white', 
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center'
        }}>
          <button
            onClick={() => navigate('/login')}
            title={t('nav.login') || 'Connexion'}
            style={{
              padding: '8px 12px',
              backgroundColor: 'white',
              border: 'none',
              color: '#2c5282',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1.1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              height: '38px',
              minWidth: '38px'
            }}
          >
            👤
          </button>
          <LanguageToggle inline variant="white" />
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '2.5rem' }}>
            Phuket Immo
          </h1>
          <p style={{ margin: '10px 0 0 0', fontSize: '1.2rem', opacity: 0.9 }}>
            {t('site.description')}
          </p>
        </div>
      </header>

      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '20px' }}>
          <h2>{t('site.welcome')}</h2>
        </div>

        <PropertyFilters 
          filters={filters} 
          onFiltersChange={setFilters} 
        />

        <PhuketMap filters={filters} />
      </main>

      <footer style={{ 
        marginTop: '40px', 
        padding: '20px', 
        backgroundColor: '#f8f9fa', 
        textAlign: 'center',
        color: '#666'
      }}>
        <p>© 2024 Phuket Immo - {t('site.title')}</p>
      </footer>
    </div>
  );
};

export default Home;
