import { createPortal } from 'react-dom';
import JobList from './JobList';
import { useBookmarksContext } from '../lib/hooks';

export default function BookmarksPopover() {
    const { bookmarkedJobItems, isLoading } = useBookmarksContext();

    return createPortal(
        <div className='bookmarks-popover'>
            <JobList jobItems={bookmarkedJobItems} isLoading={isLoading} />
        </div>,
        document.body
    );
}
