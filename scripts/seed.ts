import connectDB from '../lib/db/mongodb';
import { Property, User } from '../models';

// Free high-quality property images from Unsplash
const propertyImages = {
  apartment: [
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1545324418-cc1a9a6fded0?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1545059711-2ea82c44d44f?w=500&h=400&fit=crop',
  ],
  villa: [
    'https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=400&fit=crop',
  ],
  house: [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1560518099-92d8d8d1c8ff?w=500&h=400&fit=crop',
  ],
  plot: [
    'https://images.unsplash.com/photo-1500382017468-7049fae79424?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1459925140663-dbe0120d5ce4?w=500&h=400&fit=crop',
  ],
  commercial: [
    'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
  ],
  office: [
    'https://images.unsplash.com/photo-1497366216548-495e9b838b93?w=500&h=400&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
  ],
};

const cities = [
  { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
  { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
  { name: 'Delhi', lat: 28.7041, lng: 77.1025 },
  { name: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
  { name: 'Pune', lat: 18.5204, lng: 73.8567 },
];

const localities: { [key: string]: string[] } = {
  Bangalore: ['Koramangala', 'Indiranagar', 'Whitefield', 'MG Road', 'Jayanagar', 'Banaswadi', 'Electronic City', 'Marathahalli'],
  Mumbai: ['Bandra', 'Andheri', 'Dadar', 'Fort', 'Powai', 'Thane', 'Navi Mumbai'],
  Delhi: ['Dwarka', 'Sector 62', 'Rohini', 'New Delhi', 'Gurgaon', 'Noida'],
  Hyderabad: ['Hitech City', 'Jubilee Hills', 'Madhapur', 'Secunderabad', 'Kondapur'],
  Pune: ['Hinjewadi', 'Wakad', 'Baner', 'Kalyani Nagar', 'Viman Nagar'],
};

const amenities = ['gym', 'pool', 'parking', 'security', 'power-backup', 'water-storage', 'playground', 'library', 'elevator', 'cctv'];

const descriptions = {
  apartment: 'Modern apartment with excellent amenities, proximity to metro, shopping malls, and schools. Spacious rooms with natural light and ventilation.',
  villa: 'Luxurious villa with private pool, landscaped garden, and premium finishes. Perfect for families looking for exclusive living.',
  house: 'Independent house with good construction, ample parking, and privacy. Close to all essential services and shopping areas.',
  plot: 'Prime location plot with clear title and excellent connectivity. Suitable for residential or commercial development.',
  commercial: 'Prime commercial space with high footfall, excellent visibility, and flexible lease terms. Ideal for retail or services.',
  office: 'Well-equipped office space with parking, security, and modern infrastructure. Suitable for corporate and startup offices.',
};

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting comprehensive database seed with 500+ properties...');

    await connectDB();
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Property.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Generate 100 diverse users
    const users = [];
    const firstNames = ['Raj', 'Priya', 'Amit', 'Sneha', 'Vikram', 'Anjali', 'Rohan', 'Divya', 'Arjun', 'Neha', 'Sanjay', 'Meera', 'Arun', 'Pooja', 'Bhavesh', 'Charu', 'Deepak', 'Esha'];
    const lastNames = ['Kumar', 'Singh', 'Patel', 'Sharma', 'Verma', 'Gupta', 'Reddy', 'Desai', 'Nair', 'Mishra', 'Kapoor', 'Jain', 'Saxena', 'Bansal'];

    for (let i = 0; i < 100; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const roles = ['owner', 'agent', 'user'];
      const role = roles[Math.floor(Math.random() * roles.length)];

      users.push({
        firebaseUid: `user-${i + 1}`,
        email: `user${i + 1}@example.com`,
        displayName: `${firstName} ${lastName}`,
        phone: `+91-${Math.floor(9000000000 + Math.random() * 900000000)}`,
        role,
        isVerified: Math.random() > 0.2,
        isActive: true,
      });
    }

    const createdUsers = await User.insertMany(users);
    console.log(`✅ Seeded ${createdUsers.length} users`);

    // Generate 500+ diverse properties
    const properties: any[] = [];
    const propertyTypes = ['apartment', 'villa', 'house', 'plot', 'commercial', 'office'];
    const listingTypes = ['sale', 'rent'];
    const furnishedTypes = ['furnished', 'semi-furnished', 'unfurnished'];
    const possessionTypes = ['ready', 'under-construction'];
    const statuses = ['approved', 'pending'];

    for (const city of cities) {
      const cityLocalities = localities[city.name];

      for (let propIdx = 0; propIdx < 100; propIdx++) {
        const propertyType = propertyTypes[Math.floor(Math.random() * propertyTypes.length)];
        const listingType = listingTypes[Math.floor(Math.random() * listingTypes.length)];
        const furnished = furnishedTypes[Math.floor(Math.random() * furnishedTypes.length)];
        const possession = possessionTypes[Math.floor(Math.random() * possessionTypes.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        // Pricing based on property type and listing type
        let basePrice = 5000000;
        if (propertyType === 'apartment') basePrice = listingType === 'sale' ? 7000000 : 50000;
        if (propertyType === 'villa') basePrice = listingType === 'sale' ? 15000000 : 100000;
        if (propertyType === 'house') basePrice = listingType === 'sale' ? 8000000 : 40000;
        if (propertyType === 'plot') basePrice = 5000000;
        if (propertyType === 'commercial') basePrice = listingType === 'sale' ? 10000000 : 80000;
        if (propertyType === 'office') basePrice = listingType === 'sale' ? 12000000 : 60000;

        const price = Math.floor(basePrice + Math.random() * basePrice * 0.5);
        const area = propertyType === 'plot' ? Math.floor(2000 + Math.random() * 5000) : Math.floor(800 + Math.random() * 3000);

        const locality = cityLocalities[Math.floor(Math.random() * cityLocalities.length)];
        const owner = createdUsers[Math.floor(Math.random() * createdUsers.length)];

        const title = `${propertyType.charAt(0).toUpperCase() + propertyType.slice(1)} in ${locality}, ${city.name}`;

        const imageArray = propertyImages[propertyType as keyof typeof propertyImages];
        const selectedImages = [imageArray[Math.floor(Math.random() * imageArray.length)]];

        const selectedAmenities: string[] = [];
        for (let i = 0; i < Math.floor(Math.random() * 5) + 2; i++) {
          const amenity = amenities[Math.floor(Math.random() * amenities.length)];
          if (!selectedAmenities.includes(amenity)) {
            selectedAmenities.push(amenity);
          }
        }

        const bedrooms = ['apartment', 'house', 'villa'].includes(propertyType) ? Math.floor(Math.random() * 4) + 1 : undefined;
        const bathrooms = ['apartment', 'house', 'villa'].includes(propertyType) ? Math.floor(Math.random() * 3) + 1 : undefined;
        const parking = ['apartment', 'house', 'villa', 'office'].includes(propertyType) ? Math.floor(Math.random() * 3) + 1 : undefined;

        const isFeatured = Math.random() > 0.85; // 15% featured

        properties.push({
          title,
          description: descriptions[propertyType as keyof typeof descriptions],
          propertyType,
          listingType,
          price,
          area,
          bedrooms,
          bathrooms,
          balconies: ['apartment', 'villa'].includes(propertyType) ? Math.floor(Math.random() * 3) + 1 : undefined,
          furnished,
          possession,
          floor: ['apartment'].includes(propertyType) ? Math.floor(Math.random() * 20) + 1 : undefined,
          totalFloors: ['apartment'].includes(propertyType) ? Math.floor(Math.random() * 20) + 10 : undefined,
          parking,
          age: ['apartment', 'house', 'villa'].includes(propertyType) ? `${Math.floor(Math.random() * 15)} years` : undefined,
          address: {
            street: `${Math.floor(Math.random() * 999) + 1} ${['Main', 'Market', 'Garden', 'Park', 'Lake', 'Hill'][Math.floor(Math.random() * 6)]} Street`,
            locality,
            city: city.name,
            state: 'Various',
            pincode: `${Math.floor(Math.random() * 90000) + 10000}`,
            landmark: `Near ${['School', 'Hospital', 'Mall', 'Metro', 'Park'][Math.floor(Math.random() * 5)]}`,
          },
          location: {
            lat: city.lat + (Math.random() - 0.5) * 0.1,
            lng: city.lng + (Math.random() - 0.5) * 0.1,
          },
          amenities: selectedAmenities,
          images: selectedImages,
          owner: {
            userId: owner._id.toString(),
            name: owner.displayName,
            phone: owner.phone,
            email: owner.email,
          },
          status,
          isFeatured,
          views: Math.floor(Math.random() * 1000),
          inquiries: Math.floor(Math.random() * 50),
          shortlists: Math.floor(Math.random() * 30),
        });
      }
    }

    const createdProperties = await Property.insertMany(properties, { ordered: false });
    console.log(`✅ Seeded ${createdProperties.length} properties`);

    console.log(`\n✨ Database seeding completed successfully!`);
    console.log(`📊 Statistics:`);
    console.log(`   - Users: ${createdUsers.length}`);
    console.log(`   - Properties: ${createdProperties.length}`);
    console.log(`   - Cities: ${cities.length}`);
    console.log(`   - Property Types: ${propertyTypes.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
