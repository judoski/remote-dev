import { Context, useContext } from 'react';
import { ActiveIdContext } from '../context/ActiveIdContextProvider';
import { BookmarkContext } from '../context/BookmarkContextProvider';
import { JobItemsContext } from '../context/JobItemsContextProvider';
import { JobListContext } from '../context/JobListContextProvider';
import { SearchTextContext } from '../context/SearchTextContextProvider';

/**
 * Generic helper to reduce boilerplate for context hooks
 */
function useSafeContext<T>(context: Context<T | null>, contextName: string): T {
    const value = useContext(context);
    if (!value) {
        throw new Error(
            `use${contextName} must be used within ${contextName}Provider`
        );
    }
    return value;
}

export function useBookmarksContext() {
    return useSafeContext(BookmarkContext, 'BookmarksContext');
}

export function useActiveIdContext() {
    return useSafeContext(ActiveIdContext, 'ActiveIdContext');
}

export function useSearchTextContext() {
    return useSafeContext(SearchTextContext, 'SearchTextContext');
}

export function useJobItemsContext() {
    return useSafeContext(JobItemsContext, 'JobItemsContext');
}

export function useJobListContext() {
    return useSafeContext(JobListContext, 'JobListContext');
}
