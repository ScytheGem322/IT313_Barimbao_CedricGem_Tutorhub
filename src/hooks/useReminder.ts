import { useCallback, useEffect, useState } from 'react';

import { getReminderId } from '@/services/reminderStore';

type ReminderSnapshot = {
  bookingId: string;
  version: number;
  reminderId: string | null;
};

/** Reads the local notification id saved for a booking. */
export function useReminderId(bookingId: string | undefined) {
  const [snapshot, setSnapshot] = useState<ReminderSnapshot | null>(null);
  const [version, setVersion] = useState(0);

  const reload = useCallback(() => {
    setVersion((current) => current + 1);
  }, []);

  useEffect(() => {
    if (bookingId === undefined) {
      return;
    }

    let active = true;

    void getReminderId(bookingId)
      .then((saved) => {
        if (active) {
          setSnapshot({ bookingId, version, reminderId: saved });
        }
      })
      .catch(() => {
        if (active) {
          setSnapshot({ bookingId, version, reminderId: null });
        }
      });

    return () => {
      active = false;
    };
  }, [bookingId, version]);

  const hasCurrentSnapshot =
    snapshot !== null && snapshot.bookingId === bookingId && snapshot.version === version;

  return {
    reminderId: hasCurrentSnapshot ? snapshot.reminderId : null,
    isLoading: bookingId !== undefined && !hasCurrentSnapshot,
    reload,
  };
}