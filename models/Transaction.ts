import mongoose, { Schema, Document } from 'mongoose';
import { ITransaction } from '../types/transaction';

const TransactionSchema: Schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  type: { type: String, required: true, enum: ['CREDIT', 'DEBIT'] },
  description: { type: String, required: true },
  note: { type: Schema.Types.ObjectId, ref: 'Note' },
  status: { type: String, required: true, enum: ['PENDING', 'COMPLETED', 'FAILED'], default: 'PENDING' },
  razorpayPaymentId: { type: String },
}, {
  timestamps: true
});

export default mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);