import { useMemo } from 'react';

export interface GreetingInfo {
  greeting: string;
  headline: string;
  formattedDate: string;
}

/**
 * Computes a time-of-day welcome greeting and formatted date for the Home screen.
 */
export function useGreeting(userName = 'Explorer'): GreetingInfo {
  return useMemo(() => {
    const now = new Date();
    const hour = now.getHours();

    let greeting = 'Good Evening';
    if (hour < 12) {
      greeting = 'Good Morning';
    } else if (hour < 17) {
      greeting = 'Good Afternoon';
    }

    const formattedDate = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });

    return {
      greeting,
      headline: `Welcome, ${userName}`,
      formattedDate,
    };
  }, [userName]);
}
