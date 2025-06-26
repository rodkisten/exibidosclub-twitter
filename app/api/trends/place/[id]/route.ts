import { AUTH } from '@lib/api/auth';
import type {
  TrendsData,
  ErrorResponse,
  TrendsResponse,
  FilteredTrends
} from '@lib/types/place';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { searchParams } = new URL(request.url);
  const id = params.id;
  const limit = searchParams.get('limit');

  const response = await fetch(
    `https://api.twitter.com/1.1/trends/place.json?id=${id}`,
    AUTH
  );

  const rawData = (await response.json()) as TrendsData | ErrorResponse;

  const data =
    'errors' in rawData
      ? rawData
      : { trends: rawData[0].trends, location: rawData[0].locations[0].name };

  const limitParam = limit ? parseInt(limit, 10) : null;

  let formattedTrends = limitParam && !('errors' in data) ? data.trends : null;

  if (formattedTrends) {
    const filteredTrends = formattedTrends.filter(
      ({ tweet_volume }) => tweet_volume
    ) as FilteredTrends;

    formattedTrends = filteredTrends
      .map(({ url, ...rest }) => ({
        ...rest,
        url: url.replace(/http.*.com/, '')
      }))
      .sort((a, b) => b.tweet_volume - a.tweet_volume);

    if (limitParam) formattedTrends = formattedTrends.slice(0, limitParam);
  }

  const formattedData = formattedTrends
    ? { ...data, trends: formattedTrends }
    : null;

  return NextResponse.json(formattedData ?? data, { status: response.status });
}
