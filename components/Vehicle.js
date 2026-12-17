import { useEffect, useState } from 'react';
import { rupee, when, dest } from './data';
// import './Vehicle.css';

const Included = ({ included, cols = 'col-sm-6' }) => (
  <div className="row g-1 small2 text-secondary vehicle-included">
    {included.map((item) => (
      <div className={cols} key={item}>
        <i className="bi bi-check2 me-2" />
        {item}
      </div>
    ))}
  </div>
);

export default function Vehicle({
  cars,
  included,
  trip,
  car,
  setCar,
  step,
  go
}) {
  const [popup, setPopup] = useState(false);
  const [quote, setQuote] = useState(null);

  const c = cars[car];

  useEffect(() => {
    fetch(
      '/api/quote?' +
      new URLSearchParams({
        from: trip.from,
        to: trip.to
      })
    )
      .then((r) => (r.ok ? r.json() : null))
      .then(setQuote)
      .catch(() => setQuote(null));
  }, [trip.from, trip.to]);

  const journeyType =
    trip.type === 'Hourly'
      ? 'HOURLY'
      : trip.returnDate
        ? 'RETURN'
        : 'ONE-WAY TRANSFER';

  const locations = [
    ['bi-geo-alt', 'Pickup', trip.from],
    ...trip.stops.map((s, i) => [
      'bi-signpost',
      `Stop ${i + 1}`,
      s
    ]),
    ['bi-geo-alt', 'Drop-off', dest(trip)]
  ];

  return (
    <div className="checkout-page">

      {/* PAGE HEADING */}
      <div className="vehicle-heading">
        <span className="vehicle-breadcrumb">
          {step === 3 ? 'STEP 03 / REVIEW JOURNEY' : 'STEP 02 / CHOOSE VEHICLE'}
        </span>

        <h1>Choose your vehicle</h1>

        <p>
          Choose your vehicle and review your journey before continuing.
        </p>
      </div>

      {/* MAIN LAYOUT */}
      <div className="row vehicle-layout">

        {/* LEFT: VEHICLE OPTIONS */}
        <div className="col-lg-7 vehicle-list">

          {cars.map((v, i) => {
            const selected = i === car;

            return (
              <button
                type="button"
                key={v.name}
                className={`box pick vehicle-option ${selected ? 'vehicle-selected' : ''
                  }`}
                aria-pressed={selected}
                onClick={() => {
                  setCar(i);
                  setPopup(true);
                }}
              >
                <div className="vehicle-option-header">

                  <span className="ico vehicle-icon">
                    <i className="bi bi-car-front" />
                  </span>

                  <div className="vehicle-info">
                    <b>{v.name}</b>

                    <span className="vehicle-model">
                      {v.model}
                    </span>

                    <span className="vehicle-capacity">
                      <span>
                        <i className="bi bi-person" />
                        {v.seats} passengers
                      </span>

                      <span>
                        <i className="bi bi-bag" />
                        {v.bags} bags
                      </span>
                    </span>
                  </div>

                  <div className="vehicle-price">
                    {rupee(v.price)}
                  </div>

                  <i
                    className={`bi ${selected
                      ? 'bi-check-circle-fill'
                      : 'bi-circle'
                      } vehicle-radio`}
                  />
                </div>

                {selected && (
                  <div className="vehicle-included-section">
                    <div className="vehicle-included-title">
                      What's included
                    </div>

                    <Included included={included} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* RIGHT: JOURNEY SUMMARY */}
        <div className="col-lg-5 vehicle-summary-column">
          <section className="box vehicle-summary">

            <div className="vehicle-summary-header">
              <h2>Journey summary</h2>
              <span className="tag">{journeyType}</span>
            </div>

            {/* ROUTE MAP */}
            <div className="vehicle-map">
              <svg
                viewBox="0 0 280 90"
                role="img"
                aria-label="Illustrative route map"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="280" height="90" fill="#eaf0ed" />
                <rect
                  x="220"
                  width="60"
                  height="90"
                  fill="#d7eaee"
                />

                <path
                  d="M0 25L280 55M60 0L90 90M190 0L150 90"
                  stroke="#fff"
                  strokeWidth="4"
                />

                <path
                  d="M50 18H120V50H175V75H220"
                  fill="none"
                  stroke="#07150f"
                  strokeWidth="3"
                />

                <circle cx="50" cy="18" r="4" fill="#555" />
                <circle cx="220" cy="75" r="4" fill="#555" />
              </svg>

              <div className="vehicle-map-pickup">
                <span />
                {trip.from}
              </div>

              <div className="vehicle-map-drop">
                {dest(trip)}
                <span />
              </div>
            </div>

            {/* DISTANCE */}
            {trip.type === 'Transfer' && quote && (
              <div className="vehicle-route-stats">
                <span>
                  <i className="bi bi-geo-alt" />
                  {quote.distanceKm} km estimated
                </span>

                <span>
                  <i className="bi bi-clock" />
                  {quote.durationMin} min estimated
                </span>
              </div>
            )}

            {/* JOURNEY DETAILS */}
            <div className="vehicle-journey-details">

              <div className="vehicle-detail-item">
                <span className="ico">
                  <i className="bi bi-calendar3" />
                </span>

                <div>
                  <span className="vehicle-detail-label">
                    Pickup date &amp; time
                  </span>
                  <b>{when(trip)}</b>
                </div>
              </div>

              {locations.map(([icon, label, value]) => (
                <div className="vehicle-detail-item" key={label}>
                  <span className="ico">
                    <i className={`bi ${icon}`} />
                  </span>

                  <div>
                    <span className="vehicle-detail-label">
                      {label}
                    </span>
                    <b>{value}</b>
                  </div>
                </div>
              ))}

              {trip.returnDate && (
                <div className="vehicle-detail-item">
                  <span className="ico">
                    <i className="bi bi-arrow-repeat" />
                  </span>

                  <div>
                    <span className="vehicle-detail-label">
                      Return date
                    </span>
                    <b>{trip.returnDate}</b>
                  </div>
                </div>
              )}

            </div>
          </section>
        </div>
      </div>

      {/* BOTTOM ACTION BAR */}
      <div className="box vehicle-action-bar">

        <button
          type="button"
          className="btn btn-outline-secondary btn-sm vehicle-back-button"
          onClick={() => go(1)}
        >
          ← Back to trip details
        </button>

        <div className="vehicle-action-right">
          <div className="vehicle-total">
            <span>Total</span>
            <b>{rupee(c.price)}</b>
          </div>

          <button
            type="button"
            className="btn btn-main vehicle-continue-button"
            onClick={() => go(4)}
          >
            Continue to passenger details →
          </button>
        </div>
      </div>

      {/* VEHICLE SELECTION POPUP */}
      {popup && (
        <div
          className="overlay"
          onClick={() => setPopup(false)}
        >
          <div
            className="box vehicle-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vehicle-popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tag">YOUR SELECTION</span>

            <h2 id="vehicle-popup-title" className="vehicle-popup-title">
              {c.name}
            </h2>

            <p className="vehicle-popup-route">
              {trip.from} → {dest(trip)}
            </p>

            <div className="vehicle-popup-included">
              <details open>
                <summary>What's included</summary>
                <Included included={included} cols="col-12" />
              </details>
            </div>

            <div className="vehicle-popup-total">
              <b>Total fare</b>
              <strong>{rupee(c.price)}</strong>
            </div>

            <button
              type="button"
              className="btn btn-main w-100"
              onClick={() => {
                setPopup(false);
                go(3);
              }}
            >
              Review journey →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}