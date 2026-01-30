import { createContext } from 'react';
import { useActiveId } from '../lib/hooks';

type Props = {
    children: React.ReactNode;
};

type ActiveIdContext = {
    activeId: number | null;
};

export const ActiveIdContext = createContext<ActiveIdContext | null>(null);

export default function ActiveIdContextProvider({ children }: Props) {
    const activeId = useActiveId();

    return (
        <ActiveIdContext.Provider value={{ activeId }}>
            {children}
        </ActiveIdContext.Provider>
    );
}
