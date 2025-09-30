import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.properties": "Properties",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.language": "Language",
      "nav.login": "Login",
      
      // Property Types
      "property.villa": "Villa",
      "property.condo": "Condo",
      "property.apartment": "Apartment",
      "property.house": "House",
      "property.land": "Land",
      "property.commercial": "Commercial",
      
      // Property Status
      "status.for-sale": "For Sale",
      "status.for-rent": "For Rent",
      "status.sold": "Sold",
      "status.rented": "Rented",
      
      // Features
      "features.bedrooms": "Bedrooms",
      "features.bathrooms": "Bathrooms",
      "features.area": "Area",
      "features.parking": "Parking",
      "features.pool": "Swimming Pool",
      "features.garden": "Garden",
      "features.furnished": "Furnished",
      "features.aircon": "Air Conditioning",
      
      // Common
      "common.price": "Price",
      "common.location": "Location",
      "common.contact": "Contact",
      "common.details": "Details",
      "common.search": "Search",
      "common.filter": "Filter",
      "common.reset": "Reset",
      "common.loading": "Loading...",
      "common.error": "An error occurred",
      "common.password": "Password",
      
      // Filters
      "filters.type": "Type",
      "filters.status": "Status",
      "filters.bedrooms": "Bedrooms",
      "filters.district": "District",
      "filters.priceRange": "Price Range",
      "filters.allTypes": "All types",
      "filters.allStatuses": "All statuses",
      "filters.allBedrooms": "All",
      "filters.allDistricts": "All districts",
      
      // Units
      "units.sqm": "sqm",
      "units.thb": "THB",
      "units.per-month": "per month",
      
      // Site
      "site.title": "Phuket Immo - Real Estate in Phuket",
      "site.description": "Find your dream property in Phuket. Villas, condos, apartments and land for sale or rent.",
      "site.welcome": "Welcome to Phuket Immo"
    }
  },
  fr: {
    translation: {
      // Navigation
      "nav.home": "Accueil",
      "nav.properties": "Propriétés",
      "nav.about": "À propos",
      "nav.contact": "Contact",
      "nav.language": "Langue",
      "nav.login": "Connexion",
      
      // Property Types
      "property.villa": "Villa",
      "property.condo": "Condo",
      "property.apartment": "Appartement",
      "property.house": "Maison",
      "property.land": "Terrain",
      "property.commercial": "Commercial",
      
      // Property Status
      "status.for-sale": "À vendre",
      "status.for-rent": "À louer",
      "status.sold": "Vendu",
      "status.rented": "Loué",
      
      // Features
      "features.bedrooms": "Chambres",
      "features.bathrooms": "Salles de bain",
      "features.area": "Surface",
      "features.parking": "Parking",
      "features.pool": "Piscine",
      "features.garden": "Jardin",
      "features.furnished": "Meublé",
      "features.aircon": "Climatisation",
      
      // Common
      "common.price": "Prix",
      "common.location": "Localisation",
      "common.contact": "Contact",
      "common.details": "Détails",
      "common.search": "Rechercher",
      "common.filter": "Filtrer",
      "common.reset": "Réinitialiser",
      "common.loading": "Chargement...",
      "common.error": "Une erreur s'est produite",
      "common.password": "Mot de passe",
      
      // Filters
      "filters.type": "Type",
      "filters.status": "Statut",
      "filters.bedrooms": "Chambres",
      "filters.district": "District",
      "filters.priceRange": "Fourchette de prix",
      "filters.allTypes": "Tous les types",
      "filters.allStatuses": "Tous les statuts",
      "filters.allBedrooms": "Toutes",
      "filters.allDistricts": "Tous les districts",
      
      // Units
      "units.sqm": "m²",
      "units.thb": "THB",
      "units.per-month": "par mois",
      
      // Site
      "site.title": "Phuket Immo - Immobilier à Phuket",
      "site.description": "Trouvez la propriété de vos rêves à Phuket. Villas, condos, appartements et terrains à vendre ou à louer.",
      "site.welcome": "Bienvenue chez Phuket Immo"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;
