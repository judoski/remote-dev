import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App.tsx';
import ActiveIdContextProvider from './context/ActiveIdContextProvider.tsx';
import BookmarkContextProvider from './context/BookmarkContextProvider.tsx';
import JobItemsContextProvider from './context/JobItemsContextProvider.tsx';
import JobListContextProvider from './context/JobListContextProvider.tsx';
import SearchTextContextProvider from './context/SearchTextContextProvider.tsx';
import './index.css';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <BookmarkContextProvider>
                <ActiveIdContextProvider>
                    <SearchTextContextProvider>
                        <JobListContextProvider>
                            <JobItemsContextProvider>
                                <App />
                            </JobItemsContextProvider>
                        </JobListContextProvider>
                    </SearchTextContextProvider>
                </ActiveIdContextProvider>
            </BookmarkContextProvider>
        </QueryClientProvider>
    </React.StrictMode>
);
