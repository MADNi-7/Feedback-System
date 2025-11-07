import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FeedbackList.css';

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterTeacher, setFilterTeacher] = useState('');
  const [filterSubject, setFilterSubject] = useState('');

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  useEffect(() => {
    let filtered = feedbacks;

    if (filterTeacher) {
      filtered = filtered.filter(
        (f) => f.teacherName.toLowerCase().includes(filterTeacher.toLowerCase())
      );
    }

    if (filterSubject) {
      filtered = filtered.filter(
        (f) => f.subject.toLowerCase().includes(filterSubject.toLowerCase())
      );
    }

    setFilteredFeedbacks(filtered);
  }, [filterTeacher, filterSubject, feedbacks]);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/feedback');
      setFeedbacks(response.data);
      setFilteredFeedbacks(response.data);
    } catch (error) {
      setError('Failed to load feedbacks. Please try again.');
      console.error('Error fetching feedbacks:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRatingStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return '#4caf50';
    if (rating >= 3) return '#ff9800';
    return '#f44336';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading feedbacks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={fetchFeedbacks} className="retry-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="feedback-list-container">
      <h2>Teacher Feedback View</h2>

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="filterTeacher">Filter by Teacher:</label>
          <input
            type="text"
            id="filterTeacher"
            value={filterTeacher}
            onChange={(e) => setFilterTeacher(e.target.value)}
            placeholder="Search teacher name..."
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filterSubject">Filter by Subject:</label>
          <input
            type="text"
            id="filterSubject"
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            placeholder="Search subject..."
          />
        </div>

        <button onClick={() => { setFilterTeacher(''); setFilterSubject(''); }} className="clear-filters">
          Clear Filters
        </button>
      </div>

      <div className="stats-bar">
        <span>Total Feedbacks: <strong>{filteredFeedbacks.length}</strong></span>
        {filteredFeedbacks.length > 0 && (
          <span>
            Average Rating:{' '}
            <strong>
              {(
                filteredFeedbacks.reduce((sum, f) => sum + f.rating, 0) /
                filteredFeedbacks.length
              ).toFixed(2)}
            </strong>
          </span>
        )}
      </div>

      {filteredFeedbacks.length === 0 ? (
        <div className="no-feedback">
          <p>No feedback found.</p>
          {feedbacks.length === 0 && (
            <p className="empty-message">No feedbacks have been submitted yet.</p>
          )}
        </div>
      ) : (
        <div className="feedback-cards">
          {filteredFeedbacks.map((feedback) => (
            <div key={feedback._id} className="feedback-card">
              <div className="card-header">
                <div className="card-title">
                  <h3>{feedback.teacherName}</h3>
                  <span className="subject-badge">{feedback.subject}</span>
                </div>
                <div
                  className="rating-badge"
                  style={{ color: getRatingColor(feedback.rating) }}
                >
                  <span className="rating-stars">
                    {getRatingStars(feedback.rating)}
                  </span>
                  <span className="rating-number">{feedback.rating}/5</span>
                </div>
              </div>

              <div className="card-body">
                <p className="feedback-text">{feedback.feedback}</p>
              </div>

              <div className="card-footer">
                <div className="student-info">
                  <span className="student-name">👤 {feedback.studentName}</span>
                  <span className="student-email">{feedback.studentEmail}</span>
                </div>
                <span className="date">
                  {new Date(feedback.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;


