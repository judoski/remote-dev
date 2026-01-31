import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';
import { TPageDirection } from '../lib/types';
import { useJobItemsContext } from '../hooks/useContext';

export default function PaginationControls() {
    const { currentPage, totalNumberOfPages, handleChangePage } =
        useJobItemsContext();

    return (
        <section className='pagination'>
            {currentPage > 1 && (
                <PaginationButton
                    onClick={() => handleChangePage('previous')}
                    currentPage={currentPage}
                    direction='previous'
                />
            )}

            {currentPage < totalNumberOfPages && (
                <PaginationButton
                    onClick={() => handleChangePage('next')}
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
    direction: TPageDirection;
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
