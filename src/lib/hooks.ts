import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { fetchJobItem } from '../services/api-client';
import { BASE_API_URL } from './constants';
import { TJobItem } from './types';

type TJobListItems = {
    jobItems: TJobItem[];
};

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
    const { data: jobItem, isInitialLoading: isLoading } = useQuery({
        queryKey: ['Job-item', id],
        queryFn: () => fetchJobItem(id as number),
        staleTime: 1000 * 60 * 60, // 1 hour
        enabled: Boolean(id), // prevents running when id is null
        refetchOnWindowFocus: false,
        retry: false,
    });

    return { jobItem, isLoading };
}

export function useJobItems(searchText: string) {
    const [jobItems, setJobItems] = useState<TJobItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const totalNumberOfResults = jobItems.length;
    const jobItemsSliced = jobItems.slice(0, 7);

    useEffect(() => {
        if (!searchText) {
            setIsLoading(false);
            return;
        }

        const fetchData = async () => {
            setIsLoading(true);

            const response = await fetch(
                `${BASE_API_URL}?search=${searchText}`
            );

            const data: TJobListItems = await response.json();
            setJobItems(data.jobItems);

            setIsLoading(false);
        };

        fetchData();
    }, [searchText]);

    return { jobItemsSliced, isLoading, totalNumberOfResults };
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
