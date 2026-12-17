import { cars, included, defaults } from '@/lib/db';

export function GET() {
  return Response.json({ cars, included, ...defaults });
}
