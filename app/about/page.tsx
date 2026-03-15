'use client';

import Image from 'next/image';
import { Building2, Users, Shield, TrendingUp, Award, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Trust & Transparency',
      description: 'We verify every listing to ensure you get accurate information.',
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Our customers are at the heart of everything we do.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We constantly evolve to provide the best experience.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We are passionate about helping you find your dream home.',
    },
  ];

  const stats = [
    { value: '10L+', label: 'Properties Listed' },
    { value: '50K+', label: 'Happy Customers' },
    { value: '100+', label: 'Cities Covered' },
    { value: '5K+', label: 'Verified Agents' },
  ];

  const team = [
    {
      name: 'Rahul Sharma',
      role: 'Founder & CEO',
      image: '/images/team/rahul.jpg',
    },
    {
      name: 'Priya Patel',
      role: 'Co-Founder & COO',
      image: '/images/team/priya.jpg',
    },
    {
      name: 'Amit Kumar',
      role: 'CTO',
      image: '/images/team/amit.jpg',
    },
    {
      name: 'Sneha Gupta',
      role: 'Head of Marketing',
      image: '/images/team/sneha.jpg',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-holy-900 via-holy-800 to-holy-900 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-orange-400">HolyEstates</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            India&apos;s most trusted real estate platform, connecting buyers, sellers, 
            and renters with their perfect properties since 2020.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-6 text-lg">
                At HolyEstates, we believe that finding a home should be a joyful experience, 
                not a stressful one. Our mission is to make property transactions transparent, 
                efficient, and accessible to everyone.
              </p>
              <p className="text-gray-600 mb-6 text-lg">
                We are committed to providing verified listings, eliminating middlemen, 
                and empowering our users with the information they need to make informed decisions.
              </p>
              <div className="flex items-center gap-4">
                <Award className="h-12 w-12 text-holy-600" />
                <div>
                  <p className="font-semibold">Award Winning Platform</p>
                  <p className="text-gray-500">Recognized as India&apos;s Best Real Estate Portal 2023</p>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden bg-gray-200">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <Building2 className="h-24 w-24" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do at HolyEstates
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-holy-50 flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-holy-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The passionate people behind HolyEstates
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-400">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-holy-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Find Your Dream Home?
          </h2>
          <p className="text-holy-100 mb-8 max-w-2xl mx-auto">
            Join millions of users who have found their perfect property through HolyEstates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/search"
              className="px-8 py-4 bg-white text-holy-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Properties
            </a>
            <a
              href="/add-property"
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              List Your Property
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
