import { TJobItem } from './App';
import JobListItem from './JobListItem';

type TJobListItems = {
    jobItems: TJobItem[];
};

export function JobList({ jobItems }: TJobListItems) {
    return (
        <ul className='job-list'>
            {jobItems.map(jobItem => (
                <JobListItem key={jobItem.id} jobItem={jobItem} />
            ))}
        </ul>
    );
}

export default JobList;
