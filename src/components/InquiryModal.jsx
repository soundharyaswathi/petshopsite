import { useState } from 'react';

export function InquiryModal({ target, onClose, onConfirm }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!target) return null;

  const isService = target.type === 'service';
  const title = isService ? `Book: ${target.item.title}` : `Meet ${target.item.name}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onConfirm(
      isService
        ? `Appointment request sent for ${target.item.title}!`
        : `Meet & greet booked for ${target.item.name}!`
    );
  };

  return (
    <div className="backdrop backdrop-center" onClick={onClose} role="presentation">
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          <h3 id="modal-title" style={{ margin: 0 }}>
            {title}
          </h3>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        {submitted ? (
          <div className="form-stack">
            <div className="notice">
              Thanks, {name || 'friend'}! We received your request for{' '}
              <strong>{isService ? target.item.title : target.item.name}</strong>
              {preferredDate ? ` on ${preferredDate}` : ''}. (Frontend demo — no data is
              sent to a server.)
            </div>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="form-stack" onSubmit={handleSubmit}>
            {!isService && (
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem' }}>
                {target.item.breed} &middot; {target.item.age} &middot;{' '}
                {target.item.vaccinated ? 'Vaccinated' : 'Freshwater care guide included'}
              </p>
            )}

            <div className="field">
              <label htmlFor="visitor-name">Your Name</label>
              <input
                id="visitor-name"
                type="text"
                required
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="visitor-email">Email</label>
              <input
                id="visitor-email"
                type="email"
                required
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="visit-date">Preferred Date</label>
              <input
                id="visit-date"
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="visit-notes">
                {isService ? 'Pet name & breed' : 'Tell us about your home'}
              </label>
              <textarea
                id="visit-notes"
                rows={3}
                placeholder={
                  isService
                    ? 'e.g., Bella, 2-year-old Spaniel'
                    : 'Any experience with pets or questions?'
                }
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {isService ? 'Confirm Booking' : 'Request Meet & Greet'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
