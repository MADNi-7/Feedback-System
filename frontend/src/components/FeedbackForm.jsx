import React, { useState } from 'react';
import axios from 'axios';
import './FeedbackForm.css';

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    studentEmail: '',
    teacherName: '',
    subject: '',
    rating: '',
    feedback: '',
  });

  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await axios.post('/api/feedback', {
        ...formData,
        rating: parseInt(formData.rating),
      });

      setMessage({
        type: 'success',
        text: 'Feedback submitted successfully! Thank you for your input.',
      });

      // Reset form
      setFormData({
        studentName: '',
        studentEmail: '',
        teacherName: '',
        subject: '',
        rating: '',
        feedback: '',
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to submit feedback. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-form-container">
      <h2>Student Feedback Form</h2>
      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="form-group">
          <label htmlFor="studentName">Your Name *</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            required
            placeholder="Enter your name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentEmail">Your Email *</label>
          <input
            type="email"
            id="studentEmail"
            name="studentEmail"
            value={formData.studentEmail}
            onChange={handleChange}
            required
            placeholder="Enter your email"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="teacherName">Teacher Name *</label>
            <input
              type="text"
              id="teacherName"
              name="teacherName"
              value={formData.teacherName}
              onChange={handleChange}
              required
              placeholder="Enter teacher's name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="Enter subject"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating *</label>
          <div className="rating-container">
            {[5, 4, 3, 2, 1].map((star) => (
              <label key={star} className="rating-label">
                <input
                  type="radio"
                  name="rating"
                  value={star}
                  checked={formData.rating === star.toString()}
                  onChange={handleChange}
                  required
                />
                <span className="star">⭐</span>
                <span className="rating-number">{star}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="feedback">Your Feedback *</label>
          <textarea
            id="feedback"
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Write your feedback here..."
          />
        </div>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;


