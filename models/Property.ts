import { IProperty } from '@/types';
import mongoose, { Schema } from 'mongoose';

const PropertySchema = new Schema<IProperty>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: true,
      maxlength: 5000,
    },
    propertyType: {
      type: String,
      enum: ['apartment', 'villa', 'house', 'plot', 'commercial', 'office'],
      required: true,
    },
    listingType: {
      type: String,
      enum: ['sale', 'rent'],
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    pricePerSqFt: {
      type: Number,
      min: 0,
    },
    area: {
      type: Number,
      required: true,
      min: 0,
    },
    bedrooms: {
      type: Number,
      min: 0,
      max: 20,
    },
    bathrooms: {
      type: Number,
      min: 0,
      max: 20,
    },
    balconies: {
      type: Number,
      min: 0,
      max: 20,
    },
    furnished: {
      type: String,
      enum: ['furnished', 'semi-furnished', 'unfurnished'],
      required: true,
    },
    possession: {
      type: String,
      enum: ['ready', 'under-construction'],
      required: true,
    },
    possessionDate: {
      type: Date,
    },
    floor: {
      type: Number,
      min: 0,
    },
    totalFloors: {
      type: Number,
      min: 0,
    },
    parking: {
      type: Number,
      min: 0,
    },
    age: {
      type: String,
      trim: true,
    },
    address: {
      street: { type: String, trim: true, default: '' },
      locality: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, trim: true, default: '' },
      pincode: { type: String, trim: true, default: '' },
      landmark: { type: String, trim: true },
    },
    location: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 },
    },
    amenities: [{
      type: String,
      trim: true,
    }],
    images: [{
      type: String,
    }],
    videoTour: {
      type: String,
    },
    owner: {
      userId: { type: String, required: true },
      name: { type: String, required: true },
      phone: { type: String, default: '' },
      email: { type: String, required: true },
      photo: { type: String },
    },
    agent: {
      userId: { type: String },
      name: { type: String },
      phone: { type: String },
      email: { type: String },
      company: { type: String },
      photo: { type: String },
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'sold', 'rented'],
      default: 'pending',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    featuredUntil: {
      type: Date,
    },
    views: {
      type: Number,
      default: 0,
    },
    inquiries: {
      type: Number,
      default: 0,
    },
    shortlists: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
PropertySchema.index({ status: 1, isFeatured: 1 });
PropertySchema.index({ listingType: 1, status: 1 });
PropertySchema.index({ propertyType: 1 });
PropertySchema.index({ 'address.city': 1, 'address.locality': 1 });
PropertySchema.index({ price: 1 });
PropertySchema.index({ area: 1 });
PropertySchema.index({ bedrooms: 1 });
PropertySchema.index({ createdAt: -1 });
PropertySchema.index({ views: -1 });
PropertySchema.index({ location: '2dsphere' });

// Calculate price per sq ft before saving
PropertySchema.pre('save', function (next) {
  if (this.area > 0) {
    this.pricePerSqFt = Math.round(this.price / this.area);
  }
  next();
});

export default mongoose.models.Property || mongoose.model<IProperty>('Property', PropertySchema);
