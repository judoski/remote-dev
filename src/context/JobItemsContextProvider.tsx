import {
    createContext,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { RESULTS_PER_PAGE } from '../lib/constants';
import { useJobListContext, useSearchTextContext } from '../lib/hooks';
import { TJobItem, TPageDirection, TsortBy } from '../lib/types';

type Props = {
    children: React.ReactNode;
};

type JobItemsContextType = {
    jobItems: TJobItem[];
    jobItemsSortedAndSliced: TJobItem[];
    totalNumberOfResults: number;
    currentPage: number;
    totalNumberOfPages: number;
    sortBy: TsortBy;
    handleChangePage: (direction: TPageDirection) => void;
    handleChangeSortBy: (newsortBy: TsortBy) => void;
};

export const JobItemsContext = createContext<JobItemsContextType | null>(null);

export default function JobItemsContextProvider({ children }: Props) {
    //dependecy on other contexts
    const { debouncedSearchText } = useSearchTextContext();
    const { jobItems } = useJobListContext();

    //state
    const [currentPage, setCurrentPage] = useState(1);
    const [sortBy, setSortBy] = useState<TsortBy>('relevant');

    // derived state
    const totalNumberOfResults = jobItems.length;

    const sortedJobItems = useMemo(
        () =>
            [...jobItems].sort((a, b) => {
                if (sortBy === 'relevant') {
                    return b.relevanceScore - a.relevanceScore; // higher relevanceScore first
                } else {
                    return a.daysAgo - b.daysAgo; // more recent (lower daysAgo) first
                }
            }),
        [
            sortBy,
            jobItems, // recalculate when jobItems change (new fetch)
        ]
    );

    const totalNumberOfPages = Math.ceil(
        totalNumberOfResults / RESULTS_PER_PAGE
    );

    const jobItemsSortedAndSliced = useMemo(() => {
        const startIndex = (currentPage - 1) * RESULTS_PER_PAGE; // 0
        const endIndex = currentPage * RESULTS_PER_PAGE; // 7
        return sortedJobItems.slice(startIndex, endIndex);
    }, [currentPage, sortedJobItems]);

    useEffect(() => {
        setCurrentPage(1); // reset page to number 1 on new fetch
    }, [debouncedSearchText]);

    // event handlers/actions
    const handleChangePage = useCallback(
        () => (direction: TPageDirection) => {
            if (direction === 'previous') setCurrentPage(prev => prev - 1);
            if (direction === 'next') setCurrentPage(prev => prev + 1);
        },
        []
    );

    const handleChangeSortBy = useCallback(
        () => (newSortBy: TsortBy) => {
            setCurrentPage(1); // reset page to number 1 on sort change
            setSortBy(newSortBy);
        },
        []
    );

    const contextValue = useMemo(
        () => ({
            jobItems,
            jobItemsSortedAndSliced,
            totalNumberOfResults,
            currentPage,
            totalNumberOfPages,
            sortBy,
            handleChangePage,
            handleChangeSortBy,
        }),
        [
            jobItems,
            jobItemsSortedAndSliced,
            totalNumberOfResults,
            currentPage,
            totalNumberOfPages,
            sortBy,
            handleChangePage,
            handleChangeSortBy,
        ]
    );

    return (
        <JobItemsContext.Provider value={contextValue}>
            {children}
        </JobItemsContext.Provider>
    );
}
