import { TJobItem } from './App';
import JobList from './JobList';
import PaginationControls from './PaginationControls';
import ResultsCount from './ResultsCount';
import SortingControls from './SortingControls';

type Props = {
    jobItems: TJobItem[];
};

export default function Sidebar({ jobItems }: Props) {
    return (
        <div className='sidebar'>
            <div className='sidebar__top'>
                <ResultsCount />
                <SortingControls />
            </div>

            <JobList jobItems={jobItems} />

            <PaginationControls />
        </div>
    );
}
