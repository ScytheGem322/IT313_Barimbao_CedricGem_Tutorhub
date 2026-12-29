import type { TutoringSession } from '@/types/tutoring';
import type { Coordinates } from '@/utils/haversine';
import { haversineDistance } from '@/utils/haversine';

function distanceForSession(session: TutoringSession, origin: Coordinates): number | null {
  if (session.latitude === null || session.longitude === null) {
    return null;
  }

  return haversineDistance(origin, {
    latitude: session.latitude,
    longitude: session.longitude,
  });
}

/** Returns sessions nearest to the given coordinates first. */
export function sortSessionsByDistance(
  sessions: readonly TutoringSession[],
  origin: Coordinates,
): TutoringSession[] {
  return [...sessions].sort((first, second) => {
    const firstDistance = distanceForSession(first, origin);
    const secondDistance = distanceForSession(second, origin);

    if (firstDistance === null && secondDistance === null) return 0;
    if (firstDistance === null) return 1;
    if (secondDistance === null) return -1;

    return firstDistance - secondDistance;
  });
}
