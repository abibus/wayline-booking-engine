import { useState } from 'react';
import { rupee, when, dest } from './data';
// import './Checkout.css';

export default function Checkout({
  cars, trip, car, guest, setGuest, go, book
}) {
  const [pay, setPay] = useState('card');
  const [other, setOther] = useState(false);
  const [busy, setBusy] = useState(false);

  const c = cars[car];

  const set = (k, v) =>
    setGuest((g) => ({ ...g, [k]: v }));

  const input = (label, key, col, props = {}) => (
    <div className={col}>
      <label className="checkout-label" htmlFor={key}>
        {label}
      </label>
      <input
        id={key}
        className="form-control checkout-input"
        required
        value={guest[key] || ''}
        onChange={(e) => set(key, e.target.value)}
        {...props}
      />
    </div>
  );

  // Card details remain uncontrolled.
  const raw = (label, id, col, props) => (
    <div className={col}>
      <label className="checkout-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="form-control checkout-input"
        required
        {...props}
      />
    </div>
  );

  // Infants, adults se zyada nahi ho sakte
  const setCount = (k, v) =>
    setGuest((g) => ({
      ...g,
      [k]: v,
      ...(k === 'Adults' && { Infants: Math.min(g.Infants, v) })
    }));

  const people = guest.Adults + guest.Children;

  return (
    <div className="checkout-page">
      <div className="checkout-heading">
        <span className="checkout-breadcrumb">STEP 04 / CHECKOUT</span>
        <h1>Passenger details &amp; payment</h1>
        <p>
          Add contact and passenger information, then choose how you'd like to pay.
        </p>
      </div>

      <form
        className="row checkout-layout"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          await book();
          setBusy(false);
        }}
      >
        {/* LEFT CONTENT */}
        <div className="col-lg-8 checkout-main">

          {/* CONTACT */}
          <section className="checkout-card">
            <h2 className="checkout-card-title">
              Contact &amp; booking
            </h2>

            <div className="row g-2">
              {input('First name', 'first', 'col-sm-6')}
              {input('Last name', 'last', 'col-sm-6')}

              <div className="col-4 col-sm-2">
                <label className="checkout-label" htmlFor="code">
                  Country code
                </label>
                <select
                  id="code"
                  className="form-select checkout-input"
                  value={guest.code}
                  onChange={(e) => set('code', e.target.value)}
                >
                  <option value="+91">🇮🇳 +91</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+971">🇦🇪 +971</option>
                </select>
              </div>

              {input('Phone number', 'phone', 'col-8 col-sm-5', {
                type: 'tel'
              })}

              {input('Email address', 'email', 'col-sm-5', {
                type: 'email'
              })}

              <div className="col-12 checkout-checkbox">
                <input
                  id="other"
                  type="checkbox"
                  className="form-check-input"
                  checked={other}
                  onChange={(e) => setOther(e.target.checked)}
                />
                <label htmlFor="other">
                  Booking for someone else?
                </label>
              </div>

              {other && (
                <>
                  {input('Passenger name', 'otherName', 'col-sm-6')}
                  {input('Passenger phone', 'otherPhone', 'col-sm-6', {
                    type: 'tel'
                  })}
                </>
              )}
            </div>
          </section>

          {/* ADDITIONAL DETAILS */}
          <section className="checkout-card">
            <h2 className="checkout-card-title">
              Additional details
            </h2>

            <div className="row g-2">
              {[
                ['Adults', '12+ years', 1],
                ['Children', '2–12 years', 0],
                ['Infants', '0–2 years', 0],
                ['Luggage', 'Bags', 0]
              ].map(([k, sub, min]) => {
                const max =
                  k === 'Luggage'
                    ? c.bags
                    : k === 'Infants'
                      ? guest.Adults
                      : guest[k] + c.seats - people;

                return (
                  <div className="col-6 col-md-3" key={k}>
                    <div className="checkout-counter">
                      <b>{k}</b>
                      <span>{sub}</span>

                      <div className="checkout-counter-controls">
                        <button
                          type="button"
                          aria-label={`Fewer ${k}`}
                          disabled={guest[k] <= min}
                          onClick={() => setCount(k, guest[k] - 1)}
                        >
                          −
                        </button>

                        <strong>{guest[k]}</strong>

                        <button
                          type="button"
                          aria-label={`More ${k}`}
                          disabled={guest[k] >= max}
                          onClick={() => setCount(k, guest[k] + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {input(
                'Flight details / Tail number',
                'flight',
                'col-sm-6',
                {
                  required: false,
                  placeholder: 'e.g. AI 101 · Optional'
                }
              )}

              {input(
                'Name board details',
                'board',
                'col-sm-6',
                {
                  required: false,
                  placeholder: 'Name to display · Optional'
                }
              )}
            </div>
          </section>

          {/* PAYMENT */}
          <section className="checkout-card">
            <div className="checkout-payment-heading">
              <h2 className="checkout-card-title">Payment</h2>
              <span>
                <i className="bi bi-lock" /> Secure payment
              </span>
            </div>

            <div className="row g-2">
              {[
                ['card', 'New credit / debit card', 'bi-credit-card'],
                ['upi', 'UPI', 'bi-phone']
              ].map(([id, label, icon]) => (
                <div className="col-sm-6" key={id}>
                  <button
                    type="button"
                    className={`checkout-payment-option ${pay === id ? 'selected' : ''
                      }`}
                    aria-pressed={pay === id}
                    onClick={() => setPay(id)}
                  >
                    <i
                      className={`bi ${pay === id
                        ? 'bi-check-circle-fill'
                        : 'bi-circle'
                        }`}
                    />
                    <i className={`bi ${icon}`} />
                    {label}
                  </button>
                </div>
              ))}

              {pay === 'card' ? (
                <>
                  {raw('Card number', 'card', 'col-12', {
                    inputMode: 'numeric',
                    autoComplete: 'cc-number',
                    pattern: '[0-9 ]{13,23}',
                    placeholder: '1234 5678 9012 3456'
                  })}

                  {raw('Expiry date', 'exp', 'col-6', {
                    autoComplete: 'cc-exp',
                    pattern: '(0[1-9]|1[0-2]) ?/ ?[0-9]{2}',
                    placeholder: 'MM / YY'
                  })}

                  {raw('Security code', 'cvv', 'col-6', {
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'cc-csc',
                    pattern: '[0-9]{3,4}',
                    placeholder: 'CVV'
                  })}
                </>
              ) : (
                raw('UPI ID', 'upi', 'col-12', {
                  pattern: '[\\w.\\-]+@[A-Za-z]+',
                  placeholder: 'name@bank'
                })
              )}
            </div>
          </section>
        </div>

        {/* RIGHT BOOKING SUMMARY */}
        <aside className="col-lg-4 checkout-sidebar">
          <div className="checkout-summary">
            <span className="checkout-tag">
              {trip.type === 'Hourly'
                ? 'HOURLY'
                : trip.returnDate
                  ? 'RETURN'
                  : 'ONE-WAY TRANSFER'}
            </span>

            <h2 className="checkout-summary-title">
              Booking summary
            </h2>

            <div className="checkout-route">
              <span>PICKUP</span>
              <b>{trip.from}</b>

              <span>DROP-OFF</span>
              <b>{dest(trip)}</b>
            </div>

            <div className="checkout-trip-info">
              {when(trip)}
              <br />
              {c.name} · {people} passenger(s), {guest.Luggage} bag(s)
            </div>

            <div className="checkout-price-row">
              <span>Transfer fare</span>
              <b>{rupee(c.price)}</b>
            </div>

            <div className="checkout-price-row">
              <span>Tolls &amp; taxes</span>
              <b>Included</b>
            </div>

            <div className="checkout-total">
              <b>Total to pay</b>
              <strong>{rupee(c.price)}</strong>
            </div>

            <button
              className="checkout-pay-button"
              disabled={busy}
            >
              {busy
                ? 'Processing…'
                : `Pay now · ${rupee(c.price)}`}
            </button>

            <p className="checkout-secure">
              <i className="bi bi-lock" />
              Your payment is encrypted.
            </p>

            <button
              type="button"
              className="checkout-back-button"
              onClick={() => go(3)}
            >
              ← Back to journey summary
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}