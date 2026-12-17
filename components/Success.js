import { useState } from 'react';
import { rupee, when, dest } from './data';

export default function Success({ cars, trip, car, guest, booking, done }) {
  const [open, setOpen] = useState(true);

  const c = cars[car];
  const ref = booking.reference;

  const row = (label, value) => (
    <div className="d-flex justify-content-between align-items-center gap-2 small2 py-1">
      <span className="text-secondary">{label}</span>
      <b className="text-end">{value}</b>
    </div>
  );

  return (
    <div className="checkout-page">
      {/* PAGE HEADING */}
      <div className="success-heading">
        <span className="success-breadcrumb">STEP 05 / CONFIRMATION</span>
        <h1>Your booking</h1>
        <p>Here are the details for your upcoming transfer.</p>
      </div>

      {/* BOOKING DETAILS */}
      <div className="row g-3 align-items-start">
        <div className="col-md-8">
          <div className="success-booking-card">
            <h2>{trip.from} → {dest(trip)}</h2>
            <p className="success-date">{when(trip)}</p>
            <hr />

            <div className="success-booking-info">
              <div><span>Pickup: </span><b>{trip.from}</b></div>
              <div><span>Drop-off: </span><b>{dest(trip)}</b></div>
              <div><span>Vehicle: </span><b>{c.name}</b></div>
            </div>

            <div className="border-top mt-3 pt-3">
              {row('Booking reference', ref)}
              {row('Amount paid', rupee(booking.amount))}
            </div>
          </div>

          <button type="button" className="btn btn-link success-back" onClick={done}>
            ← Book another transfer
          </button>
        </div>

        {/* PAYMENT RECEIPT */}
        <div className="col-md-4">
          <div className="success-receipt-card">
            <span className="tag">PAID</span>
            <h2>Payment receipt</h2>
            {row('Reference', ref)}
            {row('Amount paid', rupee(booking.amount))}
            <hr />
            <span className="success-receipt-email">{guest.email}</span>
          </div>
        </div>
      </div>

      {/* CONFIRMATION MODAL */}
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div
            className="box success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="btn-close success-close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            />

            <div className="success-icon">
              <i className="bi bi-check-lg" />
            </div>

            <h2 id="confirmation-title">Booking confirmed</h2>

            <p className="success-modal-description">
              We’ve emailed your confirmation to {guest.email}.
            </p>

            <div className="success-modal-summary">
              {row('Booking reference', ref)}
              {row('Pickup', when(trip))}
              {row('Amount paid', rupee(booking.amount))}
            </div>

            <button type="button" className="btn btn-main w-100" onClick={() => setOpen(false)}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}