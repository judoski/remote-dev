import { useEffect, useState } from 'react';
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

export type TJobItem = {
    badgeLetters: string;
    company: string;
    daysAgo: number;
    id: number;
    relevanceScore: number;
    title: string;
};

type TJobListItems = {
    jobItems: TJobItem[];
};

function App() {
    const [searchText, setSearchText] = useState('');
    const [jobItems, setJobItems] = useState<TJobItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!searchText) {
            setIsLoading(false);
            return;
        }

        const fetchData = async () => {
            setIsLoading(true);

            const response = await fetch(
                `https://bytegrad.com/course-assets/projects/rmtdev/api/data?search=${searchText}`
            );

            const data: TJobListItems = await response.json();
            setJobItems(data.jobItems);

            setIsLoading(false);
        };

        fetchData();
    }, [searchText]);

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
                        <ResultsCount />
                        <SortingControls />
                    </SidebarTop>

                    <JobList jobItems={jobItems} isLoading={isLoading} />

                    <PaginationControls />
                </Sidebar>

                <JobItemContent />
            </Container>

            <Footer />
        </>
    );
}

export default App;
