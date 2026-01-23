interface Props {
    onClick: (direction: 'previous' | 'next') => void;
    currentPage: number;
}

export default function PaginationControls({ onClick, currentPage }: Props) {
    return (
        <section className='pagination'>
            <button
                onClick={() => onClick('previous')}
                className='pagination__button'
            >
                page{currentPage - 1}
            </button>
            <button
                onClick={() => onClick('next')}
                className='pagination__button'
            >
                page{currentPage + 1}
            </button>
        </section>
    );
}
