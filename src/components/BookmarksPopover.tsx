import { createPortal } from 'react-dom';
import { useBookmarks } from '../lib/hooks';
import JobList from './JobList';

export default function BookmarksPopover() {
    const { bookmarkedJobItems, isLoading } = useBookmarks();

    return createPortal(
        <div className='bookmarks-popover'>
            <JobList jobItems={bookmarkedJobItems} isLoading={isLoading} />
        </div>,
        document.body
    );
}
