# HolyEstates - India's #1 Property Portal

A full-stack real estate marketplace platform similar to Magicbricks, 99acres, Housing.com, and NoBroker. Built with Next.js 14, MongoDB, Firebase Authentication, and Cloudinary.

## Features

### For Buyers/Tenants
- Search properties by city, locality, price, BHK, and more
- View detailed property listings with photos and amenities
- Save favorite properties to wishlist
- Contact property owners directly
- EMI Calculator
- Compare properties

### For Owners/Agents
- Post properties for free
- Manage property listings
- View inquiries and leads
- Upload multiple property photos
- Track listing performance (views, inquiries)

### For Admin
- Dashboard with analytics
- Approve/reject property listings
- Feature listings
- Manage users and agents
- View all leads

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: Firebase Auth (Google + Email/Password)
- **Image Storage**: Cloudinary
- **Deployment**: Ready for Render, Vercel, or Google Cloud Run

## Prerequisites

- Node.js 18+ 
- MongoDB Atlas account
- Firebase project
- Cloudinary account

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/holy-estates?retryWrites=true&w=majority

# Firebase Client Config
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Firebase Admin Config
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Admin
ADMIN_EMAIL=shubhholyacres@gmail.com

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
holy-estates/
├── app/                    # Next.js 14 App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   ├── (public)/          # Public pages
│   ├── api/               # API routes
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/            # React components
│   ├── ui/               # UI components (Button, Input, etc.)
│   ├── layout/           # Layout components (Navbar, Footer)
│   ├── property/         # Property-related components
│   ├── search/           # Search components
│   ├── forms/            # Form components
│   ├── dashboard/        # Dashboard components
│   ├── admin/            # Admin components
│   └── auth/             # Auth components
├── lib/                   # Utility functions
│   ├── firebase/         # Firebase config and auth
│   ├── db/               # Database connection
│   └── utils/            # Helper functions
├── models/               # MongoDB models
├── hooks/                # Custom React hooks
├── types/                # TypeScript types
├── public/               # Static assets
├── middleware.ts         # Next.js middleware
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## API Routes

### Properties
- `GET /api/properties` - Get all properties (with filters)
- `POST /api/properties` - Create new property
- `GET /api/properties/featured` - Get featured properties
- `GET /api/properties/:id` - Get property by ID
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Users
- `POST /api/users/sync` - Sync user with Firebase
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/saved-properties` - Get saved properties
- `POST /api/users/saved-properties` - Save property
- `DELETE /api/users/saved-properties` - Remove saved property

### Leads
- `GET /api/leads` - Get leads
- `POST /api/leads` - Create lead (contact owner)
- `PUT /api/leads` - Update lead status

### Admin
- `GET /api/admin/stats` - Get admin dashboard stats
- `GET /api/admin/properties` - Get all properties (admin)
- `PUT /api/admin/properties` - Update property (admin)
- `DELETE /api/admin/properties` - Delete property (admin)

### Upload
- `POST /api/upload` - Upload image to Cloudinary
- `DELETE /api/upload` - Delete image from Cloudinary

## Database Models

### User
- firebaseUid: string
- email: string
- phone: string
- displayName: string
- photoURL: string
- role: 'user' | 'owner' | 'agent' | 'admin'
- isVerified: boolean
- isActive: boolean
- savedProperties: ObjectId[]

### Property
- title: string
- description: string
- propertyType: string
- listingType: 'sale' | 'rent'
- price: number
- area: number
- bedrooms: number
- bathrooms: number
- furnished: string
- possession: string
- address: object
- location: object
- amenities: string[]
- images: string[]
- owner: object
- agent: object
- status: 'pending' | 'approved' | 'rejected' | 'sold' | 'rented'
- isFeatured: boolean
- views: number
- inquiries: number
- shortlists: number

### Lead
- propertyId: string
- buyerId: string
- sellerId: string
- message: string
- status: string
- notes: string

### SavedProperty
- userId: string
- propertyId: string

## Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Render
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

### Google Cloud Run
```bash
# Build and push to Google Container Registry
gcloud builds submit --tag gcr.io/PROJECT-ID/holy-estates

# Deploy to Cloud Run
gcloud run deploy holy-estates --image gcr.io/PROJECT-ID/holy-estates --platform managed
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@holyestates.com or join our Slack channel.

---

Built with ❤️ by HolyEstates Team
