const mongoose = require('mongoose');
const Property = require('./models/Property');
require('dotenv').config();

const sampleProperties = [
  {
    title: {
      fr: "Villa moderne avec piscine à Patong",
      en: "Modern villa with pool in Patong"
    },
    description: {
      fr: "Magnifique villa de 3 chambres avec piscine privée et vue mer",
      en: "Beautiful 3-bedroom villa with private pool and sea view"
    },
    type: "villa",
    status: "for-sale",
    price: {
      amount: 12000000,
      currency: "THB",
      period: "sale"
    },
    location: {
      coordinates: {
        type: "Point",
        coordinates: [98.2964, 7.8967] // [longitude, latitude]
      },
      district: "Patong"
    },
    features: {
      bedrooms: 3,
      bathrooms: 2,
      area: {
        living: 150,
        land: 300
      },
      pool: true,
      garden: true
    },
    images: [{
      url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400",
      isMain: true
    }]
  },
  {
    title: {
      fr: "Condo luxueux à Kata Beach",
      en: "Luxury condo at Kata Beach"
    },
    description: {
      fr: "Appartement 2 chambres avec vue océan et accès direct à la plage",
      en: "2-bedroom apartment with ocean view and direct beach access"
    },
    type: "condo",
    status: "for-rent",
    price: {
      amount: 45000,
      currency: "THB",
      period: "month"
    },
    location: {
      coordinates: {
        type: "Point",
        coordinates: [98.3064, 7.8169] // [longitude, latitude]
      },
      district: "Kata"
    },
    features: {
      bedrooms: 2,
      bathrooms: 2,
      area: {
        living: 80
      },
      pool: true,
      furnished: true,
      aircon: true
    },
    images: [{
      url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400",
      isMain: true
    }]
  },
  {
    title: {
      fr: "Terrain constructible à Thalang",
      en: "Building land in Thalang"
    },
    description: {
      fr: "Terrain de 800m² dans zone résidentielle calme",
      en: "800sqm land plot in quiet residential area"
    },
    type: "land",
    status: "for-sale",
    price: {
      amount: 3200000,
      currency: "THB",
      period: "sale"
    },
    location: {
      coordinates: {
        type: "Point",
        coordinates: [98.3117, 8.0247] // [longitude, latitude]
      },
      district: "Thalang"
    },
    features: {
      area: {
        land: 800
      }
    },
    images: [{
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400",
      isMain: true
    }]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing properties
    await Property.deleteMany({});
    console.log('Cleared existing properties');
    
    // Insert sample properties
    const result = await Property.insertMany(sampleProperties);
    console.log(`Inserted ${result.length} properties`);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
