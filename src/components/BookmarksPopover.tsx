import { JobListContext } from '../context/JobListContextProvider';
import { useBookmarksContext } from '../hooks/useContext';
import JobList from './JobList';

export default function BookmarksPopover() {
    const { bookmarkedJobItems, isLoading } = useBookmarksContext();

    return (
        <div className='bookmarks-popover'>
            <JobListContext.Provider
                value={{
                    jobItems: bookmarkedJobItems,
                    isLoading,
                }}
            >
                <JobList />
            </JobListContext.Provider>
        </div>
    );
}
