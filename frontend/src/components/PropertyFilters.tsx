import React from 'react';
import { useTranslation } from 'react-i18next';

interface PropertyFiltersProps {
  filters: {
    type?: string;
    status?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    district?: string;
  };
  onFiltersChange: (filters: any) => void;
}

const PropertyFilters: React.FC<PropertyFiltersProps> = ({ filters, onFiltersChange }) => {
  const { t } = useTranslation();

  const propertyTypes = ['villa', 'condo', 'apartment', 'house', 'land', 'commercial'];
  const propertyStatuses = ['for-sale', 'for-rent'];
  const bedroomOptions = [1, 2, 3, 4, 5];
  const districts = [
    'Patong', 'Kata', 'Karon', 'Kamala', 'Surin', 'Bang Tao', 
    'Nai Harn', 'Rawai', 'Chalong', 'Phuket Town', 'Thalang'
  ];

  const handleFilterChange = (key: string, value: string | number | undefined) => {
    const newFilters = { ...filters };
    if (value === '' || value === undefined) {
      delete newFilters[key as keyof typeof newFilters];
    } else {
      (newFilters as any)[key] = value;
    }
    onFiltersChange(newFilters);
  };

  return (
    <div className="property-filters" style={{ 
      padding: '20px', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '8px', 
      marginBottom: '20px' 
    }}>
      <h3 style={{ marginTop: 0, marginBottom: '15px' }}>{t('common.filter')}</h3>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '15px' 
      }}>
        {/* Property Type */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            {t('filters.type')}
          </label>
          <select
            value={filters.type || ''}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          >
            <option value="">{t('filters.allTypes')}</option>
            {propertyTypes.map(type => (
              <option key={type} value={type}>
                {t(`property.${type}`)}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            {t('filters.status')}
          </label>
          <select
            value={filters.status || ''}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          >
            <option value="">{t('filters.allStatuses')}</option>
            {propertyStatuses.map(status => (
              <option key={status} value={status}>
                {t(`status.${status}`)}
              </option>
            ))}
          </select>
        </div>

        {/* Bedrooms */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            {t('filters.bedrooms')}
          </label>
          <select
            value={filters.bedrooms || ''}
            onChange={(e) => handleFilterChange('bedrooms', e.target.value ? parseInt(e.target.value) : undefined)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          >
            <option value="">{t('filters.allBedrooms')}</option>
            {bedroomOptions.map(num => (
              <option key={num} value={num}>
                {num}+
              </option>
            ))}
          </select>
        </div>

        {/* District */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            {t('filters.district')}
          </label>
          <select
            value={filters.district || ''}
            onChange={(e) => handleFilterChange('district', e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          >
            <option value="">{t('filters.allDistricts')}</option>
            {districts.map(district => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        {/* Min Price */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            {t('common.price')} min ({t('units.thb')})
          </label>
          <input
            type="number"
            value={filters.minPrice || ''}
            onChange={(e) => handleFilterChange('minPrice', e.target.value ? parseInt(e.target.value) : undefined)}
            placeholder="0"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>

        {/* Max Price */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            {t('common.price')} max ({t('units.thb')})
          </label>
          <input
            type="number"
            value={filters.maxPrice || ''}
            onChange={(e) => handleFilterChange('maxPrice', e.target.value ? parseInt(e.target.value) : undefined)}
            placeholder="∞"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => onFiltersChange({})}
        style={{
          marginTop: '15px',
          padding: '8px 16px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {t('common.reset')}
      </button>
    </div>
  );
};

export default PropertyFilters;
