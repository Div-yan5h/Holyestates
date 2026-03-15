'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Home, Building2, TrendingUp, Shield, Phone, ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { INDIAN_CITIES, PROPERTY_TYPES } from '@/types';
import PropertyCard from '@/components/property/PropertyCard';
import { useFeaturedProperties } from '@/hooks/useProperties';

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [listingType, setListingType] = useState<'buy' | 'rent'>('buy');
  const [selectedCity, setSelectedCity] = useState('');
  
  const { properties: featuredProperties, isLoading } = useFeaturedProperties(8);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCity) params.set('city', selectedCity);
    params.set('listingType', listingType);
    router.push(`/search?${params.toString()}`);
  };

  const stats = [
    { value: '10L+', label: 'Properties Listed' },
    { value: '50K+', label: 'Happy Customers' },
    { value: '100+', label: 'Cities Covered' },
    { value: '5K+', label: 'Verified Agents' },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Verified Listings',
      description: 'All properties are verified by our team to ensure authenticity.',
    },
    {
      icon: Phone,
      title: 'Direct Contact',
      description: 'Connect directly with property owners without any brokerage.',
    },
    {
      icon: TrendingUp,
      title: 'Price Trends',
      description: 'Get insights on property prices and market trends.',
    },
    {
      icon: MapPin,
      title: 'Locality Info',
      description: 'Detailed information about localities and neighborhoods.',
    },
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Search Properties',
      description: 'Browse thousands of verified properties across India.',
    },
    {
      step: '02',
      title: 'Shortlist Favorites',
      description: 'Save properties you like and compare them easily.',
    },
    {
      step: '03',
      title: 'Contact Owner',
      description: 'Connect directly with property owners or agents.',
    },
    {
      step: '04',
      title: 'Close the Deal',
      description: 'Visit the property and finalize your dream home.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-holy-900 via-holy-800 to-holy-900 text-white py-20 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-6 bg-white/10 text-white border-white/20 hover:bg-white/20">
              India&apos;s #1 Property Portal
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Find Your <span className="text-orange-400">Dream Home</span> Today
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10">
              Discover thousands of verified properties for sale and rent across India. 
              Your perfect home is just a click away.
            </p>

            {/* Search Box */}
            <div className="bg-white rounded-2xl p-2 shadow-2xl">
              {/* Tabs */}
              <div className="flex gap-2 mb-4 px-2">
                <button
                  onClick={() => setListingType('buy')}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                    listingType === 'buy'
                      ? 'bg-holy-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setListingType('rent')}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                    listingType === 'rent'
                      ? 'bg-holy-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Rent
                </button>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-holy-500 focus:ring-2 focus:ring-holy-200 outline-none appearance-none bg-white"
                  >
                    <option value="">Select City</option>
                    {INDIAN_CITIES.slice(0, 20).map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-[2] relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by locality, project, or landmark..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 h-auto rounded-xl border-gray-200"
                  />
                </div>
                <Button
                  type="submit"
                  className="px-8 py-4 h-auto rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </Button>
              </form>
            </div>

            {/* Quick Links */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="text-sm text-gray-400">Popular:</span>
              {['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune'].map((city) => (
                <Link
                  key={city}
                  href={`/search?city=${city}&listingType=${listingType}`}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-gray-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Browse by Property Type</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore properties across different categories to find what suits you best
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {PROPERTY_TYPES.map((type) => (
              <Link
                key={type.value}
                href={`/search?propertyType=${type.value}`}
                className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-holy-50 group-hover:bg-holy-100 flex items-center justify-center transition-colors">
                  <Home className="h-6 w-6 text-holy-600" />
                </div>
                <h3 className="font-medium text-gray-900">{type.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Properties</h2>
              <p className="text-gray-600">Handpicked premium properties for you</p>
            </div>
            <Link
              href="/search?featured=true"
              className="mt-4 md:mt-0 inline-flex items-center text-holy-600 hover:text-holy-700 font-medium"
            >
              View All Properties
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProperties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose HolyEstates?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide the best platform for buying, selling, and renting properties in India
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-xl bg-holy-50 flex items-center justify-center mb-6">
                  <feature.icon className="h-7 w-7 text-holy-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Finding your dream home is easy with our simple 4-step process
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-holy-100 mb-4">{step.step}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 transform translate-x-1/2">
                    <ArrowRight className="h-6 w-6 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-holy-600 to-holy-700">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-white mb-4">
                Are You a Property Owner?
              </h2>
              <p className="text-holy-100 text-lg max-w-xl">
                List your property for free and reach millions of potential buyers and tenants.
                No brokerage, direct contact.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/add-property">
                <Button className="px-8 py-4 h-auto bg-white text-holy-700 hover:bg-gray-100 rounded-xl">
                  <Building2 className="mr-2 h-5 w-5" />
                  Post Property FREE
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="px-8 py-4 h-auto border-white text-white hover:bg-white/10 rounded-xl">
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hear from our satisfied customers who found their dream homes through HolyEstates
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rahul Sharma',
                location: 'Mumbai',
                text: 'Found my dream apartment in just 2 weeks! The verified listings saved me so much time.',
                rating: 5,
              },
              {
                name: 'Priya Patel',
                location: 'Bangalore',
                text: 'Excellent platform with genuine listings. The direct contact feature is amazing.',
                rating: 5,
              },
              {
                name: 'Amit Kumar',
                location: 'Delhi',
                text: 'Best real estate portal in India. Easy to use and great customer support.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-holy-100 flex items-center justify-center">
                    <span className="text-holy-700 font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-t">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center gap-2 text-gray-600">
              <CheckCircle2 className="h-5 w-5 text-holy-600" />
              <span>100% Verified Listings</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <CheckCircle2 className="h-5 w-5 text-holy-600" />
              <span>Zero Brokerage</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <CheckCircle2 className="h-5 w-5 text-holy-600" />
              <span>Direct Owner Contact</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <CheckCircle2 className="h-5 w-5 text-holy-600" />
              <span>Free Property Listing</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
