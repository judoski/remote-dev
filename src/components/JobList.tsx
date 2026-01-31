import { useActiveIdContext, useJobListContext } from '../hooks/useContext';
import JobListItem from './JobListItem';
import Spinner from './Spinner';

export function JobList() {
    const { activeId } = useActiveIdContext();

    const { isLoading, jobItems } = useJobListContext();

    return (
        <ul className='job-list'>
            {isLoading && <Spinner />}

            {!isLoading &&
                jobItems.map(jobItem => (
                    <JobListItem
                        key={jobItem.id}
                        jobItem={jobItem}
                        isActive={jobItem.id === activeId}
                    />
                ))}
        </ul>
    );
}

export default JobList;
