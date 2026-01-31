import { createContext } from 'react';
import useSearchQuery from '../hooks/useSearchQuery';
import { TJobItem } from '../lib/types';
import { useSearchTextContext } from '../hooks/useContext';

type Props = {
    children: React.ReactNode;
};

type JobListContextType = {
    isLoading: boolean;
    jobItems: TJobItem[];
};

export const JobListContext = createContext<JobListContextType | null>(null);

export default function JobListContextProvider({ children }: Props) {
    //dependecy on other contexts
    const { debouncedSearchText } = useSearchTextContext();

    const { isLoading, jobItems } = useSearchQuery(debouncedSearchText);

    return (
        <JobListContext.Provider
            value={{
                isLoading,
                jobItems,
            }}
        >
            {children}
        </JobListContext.Provider>
    );
}
