export default function Trip({ trip, setTrip, next }) {
  const set = (k, v) => setTrip({ ...trip, [k]: v });

  const field = (label, key, type = 'text', col = 'col-md', extra = {}) => (
    <div className={col}>
      <label htmlFor={key}>{label}</label>
      <input
        id={key}
        type={type}
        required
        className="form-control"
        value={trip[key]}
        onChange={(e) => set(key, e.target.value)}
        {...extra}
      />
    </div>
  );

  // Hourly booking mein return journey nahi hoti
  const setType = (t) =>
    setTrip({ ...trip, type: t, returnDate: t === 'Hourly' ? null : trip.returnDate });

  return (
    <div className="checkout-page trip-page">
      <div className="checkout-heading">
        <span className="checkout-breadcrumb">STEP 01 / TRIP DETAILS</span>
        <h1>Book your transfer</h1>
        <p>Tell us where and when to pick you up.</p>
      </div>

      <form className="box" onSubmit={(e) => { e.preventDefault(); next(); }}>
        <div className="trip-type" role="group" aria-label="Booking type">
          {['Transfer', 'Hourly'].map((t) => (
            <button
              type="button"
              key={t}
              className={trip.type === t ? 'on' : ''}
              aria-pressed={trip.type === t}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="row g-3">
          {field('From', 'from', 'text', 'col-md-6', { placeholder: 'Pickup location' })}
          {trip.type === 'Transfer'
            ? field('To', 'to', 'text', 'col-md-6', { placeholder: 'Drop-off location' })
            : field('Hours', 'hours', 'number', 'col-md-6', { min: 2, max: 12 })}

          {trip.stops.map((s, i) => (
            <div className="col-12" key={i}>
              <div className="input-group">
                <input
                  className="form-control"
                  required
                  aria-label={`Stop ${i + 1}`}
                  placeholder={`Stop ${i + 1}`}
                  value={s}
                  onChange={(e) =>
                    set('stops', trip.stops.map((x, j) => (j === i ? e.target.value : x)))
                  }
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  aria-label={`Remove stop ${i + 1}`}
                  onClick={() => set('stops', trip.stops.filter((_, j) => j !== i))}
                >
                  ×
                </button>
              </div>
            </div>
          ))}

          {field('Pickup date', 'date', 'date')}
          {field('Pickup time', 'time', 'time')}
          {trip.returnDate !== null &&
            field('Return date', 'returnDate', 'date', 'col-md', { min: trip.date })}
        </div>
        {trip.returnDate !== null && (
          <div className="checkout-route mt-3">
            <span>RETURN ROUTE</span>
            <b>{trip.to || 'Drop-off'} → {trip.from || 'Pickup'}</b>
          </div>
        )}
        <div className="trip-links">
          <button type="button" className="trip-link" onClick={() => set('stops', [...trip.stops, ''])}>
            + Add stop
          </button>
          {trip.type === 'Transfer' && (
            <button
              type="button"
              className="trip-link"
              onClick={() => set('returnDate', trip.returnDate === null ? trip.date : null)}
            >
              {trip.returnDate === null ? '+ Add return journey' : '− Remove return journey'}
            </button>
          )}
        </div>

        <div className="trip-submit">
          <button className="btn btn-main">Choose vehicle →</button>
        </div>
      </form>
    </div>
  );
}