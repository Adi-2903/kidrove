import mongoose, { Schema, Document } from 'mongoose';

// 1. Define the TypeScript Interface
// This defines the types for our TypeScript compiler so we get auto-complete and type safety.
export interface IEnquiry extends Document {
    name: string;
    email: string;
    phone: string;
    createdAt: Date;
}

// 2. Define the MongoDB Schema
// This defines the rules for the actual MongoDB database.
const EnquirySchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true // Automatically removes leading/trailing spaces
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true // Converts email to lowercase before saving
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now // Automatically sets the time when the form is submitted
    },
});

// 3. Export the Model
// We export it as 'Enquiry' so we can import it in our routes to save or read data.
export default mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
