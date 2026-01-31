import { useQuery } from '@tanstack/react-query';
import { TJobItemExpanded } from '../lib/types';
import { handleError } from '../lib/utils';
import { fetchJobItem } from '../services/api-client';

export default function useJobItem(id: number | null) {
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
