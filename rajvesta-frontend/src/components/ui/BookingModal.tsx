import React, { useState } from 'react';
import { submitBookingEnquiry } from '../../services/bookingService';
import '../../styles/BookingModal.css';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageId?: number | null;
  packageName?: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, packageId, packageName }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    numberOfPersons: '',
    expectedTravelDate: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validation
    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }

    if (!formData.phone.trim()) {
      setError('Phone number is required');
      return;
    }

    if (!/^\d{10}$/.test(formData.phone.trim())) {
      setError('Phone number must be exactly 10 digits');
      return;
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    if (!formData.numberOfPersons) {
      setError('Number of persons is required');
      return;
    }

    if (!formData.expectedTravelDate) {
      setError('Expected travel date is required');
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(formData.expectedTravelDate) < today) {
      setError('Travel date cannot be in the past');
      return;
    }

    setIsLoading(true);

    try {
      await submitBookingEnquiry({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        numberOfPersons: parseInt(formData.numberOfPersons),
        expectedTravelDate: new Date(formData.expectedTravelDate),
        packageId: packageId || null,
      });

      setSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        numberOfPersons: '',
        expectedTravelDate: '',
      });

      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit enquiry. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {/* Header */}
        <div className="modal-header">
          <h2>Book Your Journey</h2>
          {packageName && (
            <p className="package-info">
              Package: <strong>{packageName}</strong>
            </p>
          )}
        </div>

        {/* Success Message */}
        {success && (
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <p>Your enquiry has been submitted successfully!</p>
            <p className="success-subtext">We'll contact you soon.</p>
          </div>
        )}

        {/* Error Message */}
        {error && <div className="modal-error">{error}</div>}

        {/* Form */}
        {!success && (
          <form onSubmit={handleSubmit} className="booking-form">
            {/* Name */}
            <div className="form-group">
              <label htmlFor="name">
                Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                disabled={isLoading}
              />
            </div>

            {/* Phone */}
            <div className="form-group">
              <label htmlFor="phone">
                Phone Number <span className="required">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (!/^\d$/.test(e.key) && !['Backspace','Delete','ArrowLeft','ArrowRight','Tab'].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                placeholder="Enter your phone number"
                maxLength={10}
                disabled={isLoading}
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email (Optional)</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                disabled={isLoading}
              />
            </div>

            {/* Number of Persons */}
            <div className="form-group">
              <label htmlFor="numberOfPersons">
                Number of Persons <span className="required">*</span>
              </label>
              <input
                type="number"
                id="numberOfPersons"
                name="numberOfPersons"
                value={formData.numberOfPersons}
                onChange={handleChange}
                onWheel={(e) => (e.target as HTMLInputElement).blur()}
                placeholder="How many people?"
                min="1"
                disabled={isLoading}
              />
            </div>

            {/* Expected Travel Date */}
            <div className="form-group">
              <label htmlFor="expectedTravelDate">
                Expected Travel Date <span className="required">*</span>
              </label>
              <input
                type="date"
                id="expectedTravelDate"
                name="expectedTravelDate"
                value={formData.expectedTravelDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                disabled={isLoading}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
