import mongoose, { Schema, Document } from 'mongoose';
import { INote } from '../types/note';

const NoteSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  fileUrl: { type: String, required: true },
  thumbnailUrl: { type: String },
  semester: { type: Number, required: true, min: 1, max: 8 },
  module: { type: String, required: true },
  subject: { type: String, required: true },
  syllabusScheme: { type: String, required: true, enum: ['2019', '2024'] },
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  saves: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  shareCount: { type: Number, default: 0 },
  viewCount: { type: Number, default: 0 },
  price: { type: Number, default: 10 }, // ₹10 per upload
  isApproved: { type: Boolean, default: false }, // Admin approval
  tags: [{ type: String }],
}, {
  timestamps: true
});

// Index for better search performance
NoteSchema.index({ semester: 1, module: 1, subject: 1, syllabusScheme: 1 });
NoteSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.models.Note || mongoose.model<INote>('Note', NoteSchema);