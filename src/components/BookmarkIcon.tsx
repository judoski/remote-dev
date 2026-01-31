import { BookmarkFilledIcon } from '@radix-ui/react-icons';
import { useBookmarksContext } from '../hooks/useContext';

type Props = {
    id: number;
};

export default function BookmarkIcon({ id }: Props) {
    const { handleToggleBookmark, bookmarkedIds } = useBookmarksContext();

    const isBookedmarked = bookmarkedIds.includes(id) ? 'filled' : ''; //styling the active bookmarked item

    return (
        <button className='bookmark-btn'>
            <BookmarkFilledIcon
                className={isBookedmarked}
                onClick={e => {
                    handleToggleBookmark(id);
                    e.stopPropagation();
                    e.preventDefault();
                }}
            />
        </button>
    );
}
