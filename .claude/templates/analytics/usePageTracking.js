import { useEffect } from 'react';
import { usePage } from '@inertiajs/react';

/**
 * Tracks page duration and title for the analytics system.
 * Call this hook once in the main layout component.
 *
 * Usage:
 *   import { usePageTracking } from '@/hooks/usePageTracking';
 *   // Inside your layout:
 *   usePageTracking();
 */
export function usePageTracking() {
    const { visitId } = usePage().props;

    useEffect(() => {
        if (!visitId) return;

        const startTime = Date.now();

        const sendData = () => {
            const duration = Math.round((Date.now() - startTime) / 1000);

            navigator.sendBeacon(
                `/api/visits/${visitId}`,
                new Blob(
                    [JSON.stringify({ duration, page_title: document.title })],
                    { type: 'application/json' }
                )
            );
        };

        window.addEventListener('beforeunload', sendData);
        return () => window.removeEventListener('beforeunload', sendData);
    }, [visitId]);
}
