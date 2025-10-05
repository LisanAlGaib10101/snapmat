import { Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  image?: string;
  provider: string;
  college?: string;
  semester: number;
  course: string;
  earnings: number;
  totalUploads: number;
  createdAt: Date;
  updatedAt: Date;
}

export type UserSession = {
  id: string;
  name: string;
  email: string;
  image?: string;
  college?: string;
  semester: number;
  course: string;
  earnings: number;
};