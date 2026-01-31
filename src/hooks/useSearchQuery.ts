import { useQuery } from '@tanstack/react-query';
import { TJobItem } from '../lib/types';
import { handleError } from '../lib/utils';
import { fetchJobItems } from '../services/api-client';

export default function useSearchQuery(searchText: string) {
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
