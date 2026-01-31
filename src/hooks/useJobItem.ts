import { useQuery } from '@tanstack/react-query';
import { baseQueries } from '../lib/queryDefaults';
import { TJobItemExpanded } from '../lib/types';
import { fetchJobItem } from '../services/api-client';

export default function useJobItem(id: number | null) {
    const { data, isInitialLoading: isLoading } = useQuery<
        TJobItemExpanded | null,
        Error
    >({
        queryKey: ['job-item', id],
        queryFn: () => fetchJobItem(id as number),
        enabled: Boolean(id), // prevents running when id is null
        ...baseQueries(),
    });

    return { jobItem: data, isLoading };
}
