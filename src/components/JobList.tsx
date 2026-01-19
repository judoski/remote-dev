import { TJobItem } from './App';
import JobListItem from './JobListItem';
import Spinner from './Spinner';

type TJobListItems = {
    jobItems: TJobItem[];
    isLoading: boolean;
};

export function JobList({ jobItems, isLoading }: TJobListItems) {
    return (
        <ul className='job-list'>
            {isLoading && <Spinner />}

            {!isLoading &&
                jobItems.map(jobItem => (
                    <JobListItem key={jobItem.id} jobItem={jobItem} />
                ))}
        </ul>
    );
}

export default JobList;
