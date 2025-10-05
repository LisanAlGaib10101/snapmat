import { Document, Types } from 'mongoose';

export interface ITransaction extends Document {
  user: Types.ObjectId;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  description: string;
  note?: Types.ObjectId;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  razorpayPaymentId?: string;
  createdAt: Date;
}