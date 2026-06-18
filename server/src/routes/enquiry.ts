import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import Enquiry from '../models/Enquiry';

const router = Router();

// 1. Define the validation rules
const validateEnquiry = [
  body('name')
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters long')
    .trim(),
  body('email')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('phone')
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[0-9]{10}$/).withMessage('Phone number must be exactly 10 digits')
];

// 2. Handle the POST request
router.post('/', validateEnquiry, async (req: Request, res: Response): Promise<void> => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ 
      success: false, 
      errors: errors.array() 
    });
    return;
  }

  const { name, email, phone } = req.body;

  try {
    // Check if MongoDB is connected (1 means connected)
    if (mongoose.connection.readyState === 1) {
      const newEnquiry = new Enquiry({ name, email, phone });
      await newEnquiry.save();

      res.status(201).json({
        success: true,
        message: 'Enquiry submitted successfully (saved to MongoDB)!',
        data: newEnquiry
      });
    } else {
      // Fallback: Save to enquiries.json
      const filePath = path.join(__dirname, '../../enquiries.json');
      let enquiries: any[] = [];

      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        try {
          enquiries = JSON.parse(fileContent);
        } catch (e) {
          enquiries = [];
        }
      }

      const mockEnquiry = {
        _id: new mongoose.Types.ObjectId().toString(),
        name,
        email,
        phone,
        createdAt: new Date().toISOString()
      };

      enquiries.push(mockEnquiry);
      fs.writeFileSync(filePath, JSON.stringify(enquiries, null, 2), 'utf-8');

      console.log('Saved enquiry to local JSON fallback:', mockEnquiry);

      res.status(201).json({
        success: true,
        message: 'Enquiry submitted successfully (saved to local JSON fallback)!',
        data: mockEnquiry
      });
    }
  } catch (error: any) {
    console.error('Save Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to save enquiry due to a server error.' 
    });
  }
});

export default router;
