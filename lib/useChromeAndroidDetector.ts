import { useState, useEffect } from 'react';

/**
 * Hook to detect if the user is using Chrome on Android.
 *
 * @return {boolean} Whether the user is using Chrome on Android
 */
export default function useChromeAndroidDetector() {
    const userAgent = navigator.userAgent;
    const [isChromeAndroid, setIsChromeAndroid] = useState(userAgent.includes('Chrome') && userAgent.includes('Android'));
    
    useEffect(() => {
        const userAgent = navigator.userAgent;
        setIsChromeAndroid(userAgent.includes('Chrome') && userAgent.includes('Android'));
        return () => {
            setIsChromeAndroid(false);
        }
    }, []);

    return isChromeAndroid;
}
