import mongoose, { Schema } from 'mongoose';
import { IAgentProfile } from '@/types';

const AgentProfileSchema = new Schema<IAgentProfile>(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    company: {
      type: String,
      trim: true,
    },
    license: {
      type: String,
      trim: true,
    },
    experience: {
      type: Number,
      min: 0,
    },
    specializations: [{
      type: String,
      trim: true,
    }],
    areas: [{
      type: String,
      trim: true,
    }],
    about: {
      type: String,
      maxlength: 2000,
    },
    website: {
      type: String,
      trim: true,
    },
    socialLinks: {
      facebook: { type: String, trim: true },
      twitter: { type: String, trim: true },
      linkedin: { type: String, trim: true },
      instagram: { type: String, trim: true },
    },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    verified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
AgentProfileSchema.index({ verified: 1 });
AgentProfileSchema.index({ specializations: 1 });
AgentProfileSchema.index({ areas: 1 });

export default mongoose.models.AgentProfile || mongoose.model<IAgentProfile>('AgentProfile', AgentProfileSchema);
