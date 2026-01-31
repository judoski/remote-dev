import { useState, useEffect } from 'react';

export default function useActiveId() {
    const [activeId, setActiveId] = useState<number | null>(null);

    useEffect(() => {
        const handleHashChange = () => {
            if (!window.location.hash) {
                setActiveId(null);
                return;
            }

            const id = parseInt(window.location.hash.slice(1)); //  convert to number and remove #
            setActiveId(id);
        };

        handleHashChange();

        window.addEventListener('hashchange', handleHashChange);

        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);

    return activeId;
}
