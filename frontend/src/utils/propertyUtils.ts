import { Property, BilingualText, PropertyPrice } from '../types/Property';

/**
 * Get the appropriate text based on current language
 */
export const getBilingualText = (text: BilingualText, language: string): string => {
  return language === 'fr' ? text.fr : text.en;
};

/**
 * Get property title in current language
 */
export const getPropertyTitle = (property: Property, language: string): string => {
  return getBilingualText(property.title, language);
};

/**
 * Get property description in current language
 */
export const getPropertyDescription = (property: Property, language: string): string => {
  return getBilingualText(property.description, language);
};

/**
 * Format price with currency and period
 */
export const formatPrice = (price: PropertyPrice, t: (key: string) => string): string => {
  const amount = new Intl.NumberFormat('en-US').format(price.amount);
  const period = price.period === 'month' ? ` ${t('units.per-month')}` : '';
  return `${amount} ${price.currency}${period}`;
};

/**
 * Get coordinates in [lat, lng] format for Leaflet
 */
export const getLeafletCoordinates = (property: Property): [number, number] => {
  return [
    property.location.coordinates.coordinates[1], // latitude
    property.location.coordinates.coordinates[0]  // longitude
  ];
};

/**
 * Get main image from property
 */
export const getMainImage = (property: Property): string | undefined => {
  const mainImg = property.images.find(img => img.isMain);
  return mainImg?.url || property.images[0]?.url;
};
