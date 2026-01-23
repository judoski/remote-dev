import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';

interface Props {
    onClick: (direction: 'previous' | 'next') => void;
    currentPage: number;
    totalNumberOfPages: number;
}

export default function PaginationControls({
    onClick,
    currentPage,
    totalNumberOfPages,
}: Props) {
    return (
        <section className='pagination'>
            {currentPage > 1 && (
                <PaginationButton
                    onClick={() => onClick('previous')}
                    currentPage={currentPage}
                    direction='previous'
                />
            )}

            {currentPage < totalNumberOfPages && (
                <PaginationButton
                    onClick={() => onClick('next')}
                    currentPage={currentPage}
                    direction='next'
                />
            )}
        </section>
    );
}

type TPaginationButton = {
    currentPage: number;
    onClick: () => void;
    direction: 'previous' | 'next';
};

function PaginationButton({
    currentPage,
    onClick,
    direction,
}: TPaginationButton) {
    const isPrevious = direction === 'previous';

    const pageNumber = isPrevious ? currentPage - 1 : currentPage + 1;

    return (
        <button
            className={`pagination__button pagination__button--${direction}`}
            onClick={e => {
                e.currentTarget.blur();
                onClick();
            }}
        >
            {isPrevious && <ArrowLeftIcon />}
            page {pageNumber}
            {!isPrevious && <ArrowRightIcon />}
        </button>
    );
}
