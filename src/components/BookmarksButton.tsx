import { TriangleDownIcon } from '@radix-ui/react-icons';
import { useEffect, useRef, useState } from 'react';
import BookmarksPopover from './BookmarksPopover';

export default function BookmarksButton() {
    const [isOpen, setisOpen] = useState(false);
    const containerRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (!(e.target instanceof Node)) return;

            if (
                containerRef.current &&
                !containerRef.current?.contains(e.target)
            )
                setisOpen(false);
        };

        document.addEventListener('click', handleClick);

        return () => document.removeEventListener('click', handleClick);
    }, []);

    return (
        <section ref={containerRef}>
            <button
                className='bookmarks-btn'
                onClick={() => setisOpen(prev => !prev)}
            >
                Bookmarks <TriangleDownIcon />
            </button>

            {isOpen && <BookmarksPopover />}
        </section>
    );
}
