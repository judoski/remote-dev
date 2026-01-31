import { useQueries, useQuery } from '@tanstack/react-query';
import { useContext, useEffect, useState } from 'react';
import { ActiveIdContext } from '../context/ActiveIdContextProvider';
import { BookmarkContext } from '../context/BookmarkContextProvider';
import { JobItemsContext } from '../context/JobItemsContextProvider';
import { JobListContext } from '../context/JobListContextProvider';
import { SearchTextContext } from '../context/SearchTextContextProvider';
import { fetchJobItem, fetchJobItems } from '../services/api-client';
import { TJobItem, TJobItemExpanded } from './types';
import { handleError } from './utils';

export function useActiveId() {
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

export function useJobItem(id: number | null) {
    const { data, isInitialLoading: isLoading } = useQuery<
        TJobItemExpanded | null,
        Error
    >({
        queryKey: ['job-item', id],
        queryFn: () => fetchJobItem(id as number),
        staleTime: 1000 * 60 * 60, // 1 hour
        enabled: Boolean(id), // prevents running when id is null
        refetchOnWindowFocus: false,
        retry: false,
        onError: handleError,
    });

    return { jobItem: data, isLoading };
}

export function useJobItems(ids: number[]) {
    const validIds = ids.filter(id => Number.isFinite(id));

    const results = useQueries({
        queries: validIds.map(id => ({
            queryKey: ['job-item', id],
            queryFn: () => fetchJobItem(id),
            staleTime: 1000 * 60 * 60, // 1 hour
            refetchOnWindowFocus: false,
            retry: false,
            onError: handleError,
        })),
    });

    const jobItems = results
        .map(result => result.data)
        .filter(jobItem => jobItem !== undefined) as TJobItemExpanded[];
    const isLoading = results.some(result => result.isLoading);

    return { jobItems, isLoading };
}

export function useSearchQuery(searchText: string) {
    const { data, isInitialLoading } = useQuery<TJobItem[], Error>({
        queryKey: ['job-items', searchText],
        queryFn: () => fetchJobItems(searchText),
        staleTime: 1000 * 60 * 60, // 1 hour
        enabled: Boolean(searchText), // prevents running when searchText is empty
        refetchOnWindowFocus: false,
        retry: false,
        onError: handleError,
    });

    return { jobItems: data ?? [], isLoading: isInitialLoading };
}

export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timerId = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(timerId);
    }, [value, delay]);

    return debouncedValue;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T>(() =>
        JSON.parse(localStorage.getItem(key) || JSON.stringify(initialValue))
    );

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as const;
}

// -----------------------------------------------------------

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
