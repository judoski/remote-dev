import { useQueries } from '@tanstack/react-query';
import { TJobItemExpanded } from '../lib/types';
import { handleError } from '../lib/utils';
import { fetchJobItem } from '../services/api-client';

export default function useJobItems(ids: number[]) {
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
