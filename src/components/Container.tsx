import { TJobItem } from './App';
import JobItemContent from './JobItemContent';
import Sidebar from './Sidebar';

type Props = {
    jobItems: TJobItem[];
};

export default function Container({ jobItems }: Props) {
    return (
        <div className='container'>
            <Sidebar jobItems={jobItems} />
            <JobItemContent />
        </div>
    );
}
