import React, { useState } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function SubmitFeedback() {
  const [form, setForm] = useState({ ticketId: '', rating: 1, comment: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/feedback', form);
      alert('Feedback submitted successfully!');
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to submit feedback');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800">
              Submit Feedback
            </h3>
            <p className="text-gray-600 mt-2">
              Help us improve by sharing your experience
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ticket ID
              </label>
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                name="ticketId"
                value={form.ticketId}
                onChange={handleChange}
                placeholder="Enter ticket ID"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Rating
              </label>
              <div className="flex items-center space-x-4">
                {[1,2,3,4,5].map(n => (
                  <label key={n} className="flex flex-col items-center cursor-pointer">
                    <input
                      type="radio"
                      className="hidden"
                      name="rating"
                      value={n}
                      checked={parseInt(form.rating) === n}
                      onChange={handleChange}
                    />
                    <div className={`text-3xl transition-transform duration-200 hover:scale-110 ${parseInt(form.rating) === n ? 'transform scale-110' : ''}`}>
                      {n <= parseInt(form.rating) ? '⭐' : '☆'}
                    </div>
                    <span className="text-sm text-gray-600 mt-1">{n}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Comment
              </label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 min-h-[120px]"
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Share your experience with us..."
              ></textarea>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-[1.02]"
              >
                Submit Feedback
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
