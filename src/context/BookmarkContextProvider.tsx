import { createContext } from 'react';
import { TJobItemExpanded } from '../lib/types';
import useJobItems from '../hooks/useJobItems';
import useLocalStorage from '../hooks/useLocalStorage';

interface Props {
    children: React.ReactNode;
}

type BookmarkContextProps = {
    bookmarkedIds: number[];
    handleToggleBookmark: (id: number) => void;
    isLoading: boolean;
    bookmarkedJobItems: TJobItemExpanded[];
};

export const BookmarkContext = createContext<BookmarkContextProps | null>(null);

export default function BookmarkContextProvider({ children }: Props) {
    const [bookmarkedIds, setBookmarkIds] = useLocalStorage<number[]>(
        'bookmarkedIds',
        []
    );

    const { jobItems: bookmarkedJobItems, isLoading } =
        useJobItems(bookmarkedIds);

    const handleToggleBookmark = (id: number) => {
        if (bookmarkedIds.includes(id))
            setBookmarkIds(prev => prev.filter(item => item !== id));
        else setBookmarkIds(prev => [...prev, id]);
    };

    return (
        <BookmarkContext.Provider
            value={{
                bookmarkedIds,
                bookmarkedJobItems,
                isLoading,
                handleToggleBookmark,
            }}
        >
            {children}
        </BookmarkContext.Provider>
    );
}
