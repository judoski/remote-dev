import { TriangleDownIcon } from '@radix-ui/react-icons';
import { useState } from 'react';
import BookmarksPopover from './BookmarksPopover';

export default function BookmarksButton() {
    const [isOpen, setisOpen] = useState(false);

    return (
        <section>
            <button
                className='bookmarks-btn'
                onClick={() => setisOpen(!isOpen)}
            >
                Bookmarks <TriangleDownIcon />
            </button>

            {isOpen && <BookmarksPopover />}
        </section>
    );
}
