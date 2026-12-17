'use client';
import { useEffect, useState } from 'react';
import { Header, Stepper, Footer } from '@/components/Chrome';
import Trip from '@/components/Trip';
import Vehicle from '@/components/Vehicle';
import Checkout from '@/components/Checkout';
import Success from '@/components/Success';

export default function Home() {
  const [step, setStep] = useState(1);
  const [car, setCar] = useState(0);
  const [trip, setTrip] = useState(null);
  const go = (n) => { setStep(n); window.scrollTo(0, 0); };
  const [guest, setGuest] = useState(null);
  const [config, setConfig] = useState(null);
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/config')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { setConfig(d); setTrip(d.trip); setGuest(d.guest); })
      .catch(() => setError('Could not load booking data. Refresh to try again.'));
  }, []);

  const book = async () => {
    setError('');
    try {
      const r = await fetch('/api/bookings', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trip, car, guest }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setBooking(d);
      go(5);
    } catch {
      setError('Booking failed. Check your details and try again.');
    }
  };

  if (!config) return <p className="text-center p-5" role="status">{error || 'Loading…'}</p>;
  const { cars, included } = config;

  return (
    <>
      <Header />
      <Stepper step={step} />
      <main className="mx-1  lg:mx-5 px-5 py-4 flex-grow-1">
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {step === 1 && <Trip trip={trip} setTrip={setTrip} next={() => go(2)} />}
        {(step === 2 || step === 3) && <Vehicle {...{ cars, included, trip, car, setCar, step, go }} />}
        {step === 4 && <Checkout {...{ cars, trip, car, guest, setGuest, go, book }} />}
        {step === 5 && <Success {...{ cars, trip, car, guest, booking }} done={() => go(1)} />}
      </main>
      <Footer />
    </>
  );
}
