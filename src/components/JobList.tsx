import { useActiveIdContext } from '../lib/hooks';
import { TJobItem } from '../lib/types';
import JobListItem from './JobListItem';
import Spinner from './Spinner';

type TJobListItems = {
    jobItems: TJobItem[];
    isLoading: boolean;
};

export function JobList({ jobItems, isLoading }: TJobListItems) {
    const { activeId } = useActiveIdContext();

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
