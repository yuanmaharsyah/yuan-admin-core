import { router } from '@inertiajs/react';
import { useEffect } from 'react';

const CHANNEL = 'admin-session';

/**
 * Keeps the tabs of one browser in step with the session they share. Every
 * page says which side it is on; a tab that hears the other side reloads and
 * the server sends it where it belongs. Signed out elsewhere: a signed-in tab
 * drops its history first (Back can't show earlier pages) and lands on the
 * login page. Signed in elsewhere: a login tab lands on the home page.
 */
export function useSessionSync(signedIn: boolean): void {
    useEffect(() => {
        if (typeof BroadcastChannel === 'undefined') {
            return;
        }

        const channel = new BroadcastChannel(CHANNEL);

        channel.postMessage(signedIn ? 'signed-in' : 'signed-out');
        channel.onmessage = (event: MessageEvent) => {
            if (event.data !== (signedIn ? 'signed-out' : 'signed-in')) {
                return;
            }

            if (signedIn) {
                router.clearHistory();
            }

            window.location.reload();
        };

        return () => channel.close();
    }, [signedIn]);
}
