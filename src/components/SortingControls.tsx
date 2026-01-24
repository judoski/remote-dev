import { TsortBy } from '../lib/types';

type SortingControlsProps = {
    onClick: (newsortBy: TsortBy) => void;
    sortBy: TsortBy;
};

export default function SortingControls({
    onClick,
    sortBy,
}: SortingControlsProps) {
    return (
        <section className='sorting'>
            <SortingButtons
                onClick={() => onClick('relevant')}
                isActive={sortBy === 'relevant'}
            >
                Relevant
            </SortingButtons>

            <SortingButtons
                onClick={() => onClick('recent')}
                isActive={sortBy === 'recent'}
            >
                Recent
            </SortingButtons>
        </section>
    );
}

type Props = {
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
};

function SortingButtons({ onClick, isActive, children }: Props) {
    return (
        <button
            className={`sorting__button ${
                isActive ? 'sorting__button--active' : ''
            }`}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
