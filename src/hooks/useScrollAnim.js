import { useEffect, useRef, useState } from 'react';

export const useScrollAnim = (options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }) => {
    const elementRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            // If the element crosses the threshold, mark as visible
            if (entry.isIntersecting) {
                setIsVisible(true);
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        }, options);

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => {
            if (elementRef.current) {
                observer.unobserve(elementRef.current);
            }
        };
    }, [options]);

    return [elementRef, isVisible];
};
