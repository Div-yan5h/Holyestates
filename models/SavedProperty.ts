import mongoose, { Schema } from 'mongoose';
import { ISavedProperty } from '@/types';

const SavedPropertySchema = new Schema<ISavedProperty>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    propertyId: {
      type: String,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicate saves
SavedPropertySchema.index({ userId: 1, propertyId: 1 }, { unique: true });

export default mongoose.models.SavedProperty || mongoose.model<ISavedProperty>('SavedProperty', SavedPropertySchema);
