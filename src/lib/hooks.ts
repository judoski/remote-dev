import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchJobItem, fetchJobItems } from '../services/api-client';
import { TJobItem, TJobItemExpanded } from './types';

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
    const { data, isInitialLoading: isLoading } =
        useQuery<TJobItemExpanded | null>({
            queryKey: ['job-item', id],
            queryFn: () => fetchJobItem(id as number),
            staleTime: 1000 * 60 * 60, // 1 hour
            enabled: Boolean(id), // prevents running when id is null
            refetchOnWindowFocus: false,
            retry: false,
        });

    return { jobItem: data, isLoading };
}

export function useJobItems(searchText: string) {
    const { data, isInitialLoading } = useQuery<TJobItem[], Error>({
        queryKey: ['job-items', searchText],
        queryFn: () => fetchJobItems(searchText),
        staleTime: 1000 * 60 * 60, // 1 hour
        enabled: Boolean(searchText), // prevents running when id is null
        refetchOnWindowFocus: false,
        retry: false,
        onError: error => {
            toast.error(error.message);
        },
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
