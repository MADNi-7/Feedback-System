import express from 'express';
import Feedback from '../models/Feedback.js';

const router = express.Router();

// Get all feedback
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get feedback by teacher name
router.get('/teacher/:teacherName', async (req, res) => {
  try {
    const { teacherName } = req.params;
    const feedbacks = await Feedback.find({ teacherName }).sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit new feedback
router.post('/', async (req, res) => {
  try {
    const { studentName, studentEmail, teacherName, subject, rating, feedback } = req.body;

    // Validation
    if (!studentName || !studentEmail || !teacherName || !subject || !rating || !feedback) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const newFeedback = new Feedback({
      studentName,
      studentEmail,
      teacherName,
      subject,
      rating,
      feedback,
    });

    const savedFeedback = await newFeedback.save();
    res.status(201).json(savedFeedback);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get feedback statistics for a teacher
router.get('/stats/teacher/:teacherName', async (req, res) => {
  try {
    const { teacherName } = req.params;
    const feedbacks = await Feedback.find({ teacherName });
    
    const stats = {
      totalFeedbacks: feedbacks.length,
      averageRating: feedbacks.length > 0
        ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(2)
        : 0,
      ratingDistribution: {
        5: feedbacks.filter(f => f.rating === 5).length,
        4: feedbacks.filter(f => f.rating === 4).length,
        3: feedbacks.filter(f => f.rating === 3).length,
        2: feedbacks.filter(f => f.rating === 2).length,
        1: feedbacks.filter(f => f.rating === 1).length,
      },
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


