import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { RESULTS_PER_PAGE } from '../lib/constants';
import { useDebounce, useSearchQuery } from '../lib/hooks';
import { TPageDirection, TsortBy } from '../lib/types';
import Background from './Background';
import BookmarksButton from './BookmarksButton';
import Container from './Container';
import Footer from './Footer';
import Header, { HeaderTop } from './Header';
import JobItemContent from './JobItemContent';
import JobList from './JobList';
import Logo from './Logo';
import PaginationControls from './PaginationControls';
import ResultsCount from './ResultsCount';
import SearchForm from './SearchForm';
import Sidebar, { SidebarTop } from './Sidebar';
import SortingControls from './SortingControls';

function App() {
    // state
    const [searchText, setSearchText] = useState('');
    const debouncedSearchText = useDebounce(searchText, 300);
    const { isLoading, jobItems } = useSearchQuery(debouncedSearchText);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortBy, setSortBy] = useState<TsortBy>('relevant');

    // derived state
    const totalNumberOfResults = jobItems.length;

    const sortedJobItems = [...jobItems].sort((a, b) => {
        if (sortBy === 'relevant') {
            return b.relevanceScore - a.relevanceScore; // higher relevanceScore first
        } else {
            return a.daysAgo - b.daysAgo; // more recent (lower daysAgo) first
        }
    });

    const totalNumberOfPages = Math.ceil(
        totalNumberOfResults / RESULTS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * RESULTS_PER_PAGE; // 0
    const endIndex = currentPage * RESULTS_PER_PAGE; // 7
    const jobItemsSortedAndSliced = sortedJobItems.slice(startIndex, endIndex);

    useEffect(() => {
        setCurrentPage(1); // reset page to number 1 on new fetch
    }, [debouncedSearchText]);

    // event handlers/actions
    const handleChangePage = (direction: TPageDirection) => {
        if (direction === 'previous') setCurrentPage(prev => prev - 1);
        if (direction === 'next') setCurrentPage(prev => prev + 1);
    };

    const handleChangesortBy = (newsortBy: TsortBy) => {
        setCurrentPage(1); // reset page to number 1 on sort change
        setSortBy(newsortBy);
    };

    return (
        <>
            <Background />

            <Header>
                <HeaderTop>
                    <Logo />
                    <BookmarksButton />
                </HeaderTop>

                <SearchForm
                    searchText={searchText}
                    setSearchText={setSearchText}
                />
            </Header>

            <Container>
                <Sidebar>
                    <SidebarTop>
                        <ResultsCount
                            totalNumberOfResults={totalNumberOfResults}
                        />
                        <SortingControls
                            onClick={handleChangesortBy}
                            sortBy={sortBy}
                        />
                    </SidebarTop>

                    <JobList
                        jobItems={jobItemsSortedAndSliced}
                        isLoading={isLoading}
                    />

                    <PaginationControls
                        onClick={handleChangePage}
                        currentPage={currentPage}
                        totalNumberOfPages={totalNumberOfPages}
                    />
                </Sidebar>

                <JobItemContent />
            </Container>

            <Footer />

            <Toaster position={'top-right'} />
        </>
    );
}

export default App;
