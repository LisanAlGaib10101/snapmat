import { Document, Types } from 'mongoose';

export interface INote extends Document {
  title: string;
  description: string;
  fileUrl: string;
  thumbnailUrl?: string;
  semester: number;
  module: string;
  subject: string;
  syllabusScheme: '2019' | '2024';
  uploadedBy: Types.ObjectId;
  likes: Types.ObjectId[];
  saves: Types.ObjectId[];
  shareCount: number;
  viewCount: number;
  price: number;
  isApproved: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type NoteFilters = {
  semester?: number;
  module?: string;
  subject?: string;
  syllabusScheme?: '2019' | '2024';
  search?: string;
};