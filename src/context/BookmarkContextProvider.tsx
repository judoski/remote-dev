import { createContext } from 'react';
import { useLocalStorage } from '../lib/hooks';

interface Props {
    children: React.ReactNode;
}

type BookmarkContextProps = {
    bookmarkedIds: number[];
    handleToggleBookmark: (id: number) => void;
};

export const BookmarkContext = createContext<BookmarkContextProps | null>(null);

export default function BookmarkContextProvider({ children }: Props) {
    const [bookmarkedIds, setBookmarkIds] = useLocalStorage<number[]>(
        'bookmarkedIds',
        []
    );

    const handleToggleBookmark = (id: number) => {
        if (bookmarkedIds.includes(id))
            setBookmarkIds(prev => prev.filter(item => item !== id));
        else setBookmarkIds(prev => [...prev, id]);
    };

    return (
        <BookmarkContext.Provider
            value={{ bookmarkedIds, handleToggleBookmark }}
        >
            {children}
        </BookmarkContext.Provider>
    );
}
