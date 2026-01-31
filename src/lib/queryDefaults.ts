import { handleError } from './utils';

export const baseQueries = () => ({
    staleTime: 1000 * 60 * 60, // 1 hour
    refetchOnWindowFocus: false,
    retry: false,
    onError: handleError,
});
