import { JobListContext } from '../context/JobListContextProvider';
import { useJobItemsContext, useJobListContext } from '../lib/hooks';
import JobList from './JobList';

export default function JobLIstSearch() {
    const { jobItemsSortedAndSliced } = useJobItemsContext();
    const { isLoading } = useJobListContext();

    return (
        <JobListContext.Provider
            value={{
                isLoading,
                jobItems: jobItemsSortedAndSliced,
            }}
        >
            <JobList />
        </JobListContext.Provider>
    );
}
