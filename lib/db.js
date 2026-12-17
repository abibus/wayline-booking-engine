// Server-side demo data. Replace with your database.
export const cars = [
  { name: 'Executive Sedan', model: 'Toyota Camry or similar', seats: 3, bags: 2, price: 2450 },
  { name: 'Premium SUV', model: 'Toyota Innova Hycross or similar', seats: 5, bags: 4, price: 3350 },
  { name: 'Luxury Van', model: 'Mercedes-Benz V-Class or similar', seats: 6, bags: 6, price: 6800 },
];
export const included = ['Meet & greet at arrivals', 'Flight monitoring', '45 minutes of airport wait time', 'Tolls and taxes'];
export const defaults = {
  trip: { type: 'Transfer', from: 'Mumbai Airport (BOM), T2', to: 'Taj Lands End, Bandra',
    date: '2026-12-18', time: '10:30', hours: 4, stops: [], returnDate: null },
  guest: { first: 'Aarav', last: 'Mehta', code: '+91', phone: '98765 43210', email: 'aarav@example.com',
    Adults: 1, Children: 0, Infants: 0, Luggage: 1 },
};
