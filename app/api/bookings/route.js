import { cars } from '@/lib/db';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const { trip, car, guest } = body || {};
  const vehicle = cars[car];
  if (!vehicle || !trip?.from || !trip?.date || !trip?.time || !guest?.first || !guest?.email) {
    return Response.json({ error: 'Some booking details are missing.' }, { status: 400 });
  }
  // The price comes from the server, never from the browser. Save the booking and take payment here.
  const reference = 'WL-' + Math.floor(10000 + Math.random() * 90000);
  return Response.json({ reference, amount: vehicle.price }, { status: 201 });
}
