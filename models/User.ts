import mongoose, { Schema, Document } from 'mongoose';
import { IUser } from '../types/user';

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  image: { type: String },
  provider: { type: String, required: true },
  college: { type: String },
  semester: { type: Number, required: true, min: 1, max: 8 },
  course: { type: String, required: true },
  earnings: { type: Number, default: 0 },
  totalUploads: { type: Number, default: 0 },
}, {
  timestamps: true
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);