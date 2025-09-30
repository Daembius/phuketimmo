const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  // Basic Information
  title: {
    fr: { type: String, required: true },
    en: { type: String, required: true }
  },
  description: {
    fr: { type: String, required: true },
    en: { type: String, required: true }
  },
  
  // Property Details
  type: {
    type: String,
    enum: ['villa', 'condo', 'apartment', 'house', 'land', 'commercial'],
    required: true
  },
  status: {
    type: String,
    enum: ['for-sale', 'for-rent', 'sold', 'rented'],
    default: 'for-sale'
  },
  
  // Pricing
  price: {
    amount: { type: Number, required: true },
    currency: { type: String, default: 'THB' },
    period: { type: String, enum: ['sale', 'month', 'year'], default: 'sale' }
  },
  
  // Location
  location: {
    address: {
      fr: String,
      en: String
    },
    district: String,
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true
      }
    }
  },
  
  // Property Features
  features: {
    bedrooms: Number,
    bathrooms: Number,
    area: {
      living: Number, // in sqm
      land: Number    // in sqm
    },
    parking: Number,
    pool: { type: Boolean, default: false },
    garden: { type: Boolean, default: false },
    furnished: { type: Boolean, default: false },
    aircon: { type: Boolean, default: false }
  },
  
  // Media
  images: [{
    url: String,
    caption: {
      fr: String,
      en: String
    },
    isMain: { type: Boolean, default: false }
  }],
  
  // Contact Information
  agent: {
    name: String,
    phone: String,
    email: String
  },
  
  // SEO & Admin
  slug: {
    fr: String,
    en: String
  },
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  
}, {
  timestamps: true
});

// Indexes for better performance
propertySchema.index({ 'location.coordinates': '2dsphere' });
propertySchema.index({ type: 1, status: 1 });
propertySchema.index({ 'price.amount': 1 });
propertySchema.index({ featured: -1, createdAt: -1 });

module.exports = mongoose.model('Property', propertySchema);
