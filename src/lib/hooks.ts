import { useContext } from 'react';
import { ActiveIdContext } from '../context/ActiveIdContextProvider';
import { BookmarkContext } from '../context/BookmarkContextProvider';
import { JobItemsContext } from '../context/JobItemsContextProvider';
import { JobListContext } from '../context/JobListContextProvider';
import { SearchTextContext } from '../context/SearchTextContextProvider';

export function useBookmarksContext() {
    const context = useContext(BookmarkContext);

    if (!context)
        throw new Error(
            'useBookmarksContext must be used within BookmarksContextProvider'
        );

    return context;
}

export function useActiveIdContext() {
    const context = useContext(ActiveIdContext);

    if (!context)
        throw new Error(
            'useActiveIdContext must be used within ActiveIdContextProvider'
        );

    return context;
}

export function useSearchTextContext() {
    const context = useContext(SearchTextContext);

    if (!context)
        throw new Error(
            'useSearchTextContext must be used within SearchTextContextProvider'
        );

    return context;
}

export function useJobItemsContext() {
    const context = useContext(JobItemsContext);

    if (!context)
        throw new Error(
            'useJobItemsContext must be used within JobItemsContextProvider'
        );

    return context;
}

export function useJobListContext() {
    const context = useContext(JobListContext);

    if (!context)
        throw new Error(
            'useJobListContext must be used within JobListContextProvider'
        );

    return context;
}
