import { useJobItemsContext } from '../lib/hooks';

export default function SortingControls() {
    const { sortBy, handleChangesortBy } = useJobItemsContext();

    return (
        <section className='sorting'>
            <SortingButtons
                onClick={() => handleChangesortBy('relevant')}
                isActive={sortBy === 'relevant'}
            >
                Relevant
            </SortingButtons>

            <SortingButtons
                onClick={() => handleChangesortBy('recent')}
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
