
export function Header() {
  return (
    <header className="wayline-header">
      <div className="wayline-header-inner">
        <div className="wayline-brand">
          <span className="wayline-logo">
            <i className="bi bi-arrow-up-right" />
          </span>
          <span>wayline</span>
        </div>

        <div className="wayline-header-right">
          <span className="wayline-help">Need help?</span>
          <span className="wayline-currency">INR ₹</span>
        </div>
      </div>
    </header>
  );
}

export function Stepper({ step }) {
  const names = [
    'Trip details',
    'Choose vehicle',
    'Review journey',
    'Passenger & payment',
    'Confirmation',
  ];

  return (
    <nav className="wayline-stepper">
      <div className="wayline-stepper-inner">
        {names.map((name, i) => {
          const number = i + 1;
          const completed = number < step;
          const active = number === step;

          return (
            <div className="wayline-step-item" key={name}>
              <span
                className={`wayline-step-dot ${completed
                  ? 'wayline-step-done'
                  : active
                    ? 'wayline-step-active'
                    : ''
                  }`}
              >
                {completed ? (
                  <i className="bi bi-check" />
                ) : (
                  number
                )}
              </span>

              <span
                className={`wayline-step-label ${active ? 'wayline-label-active' : ''
                  }`}
              >
                {name}
              </span>

              {i < names.length - 1 && (
                <span className="wayline-step-line" />
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="wayline-footer">
      <div className="wayline-footer-inner">
        <div className="wayline-footer-brand">
          <b>wayline</b> / Private transfers
        </div>

        <div className="wayline-footer-links">
          <span>Support</span>
          <span>Privacy & terms</span>
          <span>© Wayline</span>
        </div>
      </div>
    </footer>
  );
}
