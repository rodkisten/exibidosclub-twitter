import { AUTH } from '@lib/api/auth';
import type { AvailablePlaces } from '@lib/types/available';
import { NextResponse } from 'next/server';

export async function GET() {
  const response = await fetch(
    'https://api.twitter.com/1.1/trends/available.json',
    AUTH
  );

  const data = (await response.json()) as AvailablePlaces;

  return NextResponse.json(data, { status: response.status });
}
