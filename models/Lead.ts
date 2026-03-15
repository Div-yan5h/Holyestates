import mongoose, { Schema } from 'mongoose';
import { ILead } from '@/types';

const LeadSchema = new Schema<ILead>(
  {
    propertyId: {
      type: String,
      required: true,
      index: true,
    },
    propertyTitle: {
      type: String,
      required: true,
    },
    buyerId: {
      type: String,
      required: true,
      index: true,
    },
    buyerName: {
      type: String,
      required: true,
    },
    buyerEmail: {
      type: String,
      required: true,
    },
    buyerPhone: {
      type: String,
      required: true,
    },
    sellerId: {
      type: String,
      required: true,
      index: true,
    },
    sellerName: {
      type: String,
      required: true,
    },
    sellerEmail: {
      type: String,
      required: true,
    },
    sellerPhone: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'visited', 'negotiating', 'closed', 'rejected'],
      default: 'new',
    },
    notes: {
      type: String,
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
LeadSchema.index({ createdAt: -1 });
LeadSchema.index({ status: 1 });
LeadSchema.index({ buyerId: 1, createdAt: -1 });
LeadSchema.index({ sellerId: 1, createdAt: -1 });

export default mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
