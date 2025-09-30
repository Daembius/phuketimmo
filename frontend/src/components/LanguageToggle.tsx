import React from 'react';
import { useTranslation } from 'react-i18next';

interface LanguageToggleProps {
  inline?: boolean;
  variant?: 'default' | 'white';
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ inline = false, variant = 'default' }) => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  const isWhite = variant === 'white';

  return (
    <button
      onClick={toggleLanguage}
      style={{
        position: inline ? 'relative' : 'absolute',
        top: inline ? 'auto' : '20px',
        right: inline ? 'auto' : '20px',
        zIndex: 1000,
        padding: '8px 12px',
        backgroundColor: isWhite ? 'white' : '#2c5282',
        color: isWhite ? '#2c5282' : 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
        boxShadow: isWhite ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
        height: inline ? '38px' : 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {i18n.language === 'fr' ? '🇬🇧 EN' : '🇫🇷 FR'}
    </button>
  );
};

export default LanguageToggle;
