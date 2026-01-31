import { createContext, useState } from 'react';
import useDebounce from '../hooks/useDebounce';

type Props = {
    children: React.ReactNode;
};

type SearchTextContextType = {
    searchText: string;
    debouncedSearchText: string;
    handleChangeSearchText: (newSearchText: string) => void;
};

export const SearchTextContext = createContext<SearchTextContextType | null>(
    null
);

export default function SearchTextContextProvider({ children }: Props) {
    const [searchText, setSearchText] = useState('');
    const debouncedSearchText = useDebounce(searchText, 300);

    const handleChangeSearchText = (newSearchText: string) => {
        setSearchText(newSearchText);
    };

    return (
        <SearchTextContext.Provider
            value={{
                searchText,
                debouncedSearchText,
                handleChangeSearchText,
            }}
        >
            {children}
        </SearchTextContext.Provider>
    );
}
