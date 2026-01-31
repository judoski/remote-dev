import { useQuery } from '@tanstack/react-query';
import { baseQueries } from '../lib/queryDefaults';
import { TJobItem } from '../lib/types';
import { fetchJobItems } from '../services/api-client';

export default function useSearchQuery(searchText: string) {
    const { data, isInitialLoading } = useQuery<TJobItem[], Error>({
        queryKey: ['job-items', searchText],
        queryFn: () => fetchJobItems(searchText),
        enabled: Boolean(searchText), // prevents running when searchText is empty
        ...baseQueries(),
    });

    return { jobItems: data ?? [], isLoading: isInitialLoading };
}
