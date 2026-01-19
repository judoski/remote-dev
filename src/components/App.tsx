import { useEffect, useState } from 'react';
import Background from './Background';
import Container from './Container';
import Footer from './Footer';
import Header from './Header';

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

    useEffect(() => {
        const fetchData = async () => {
            if (!searchText) return;

            const response = await fetch(
                `https://bytegrad.com/course-assets/projects/rmtdev/api/data?search=${searchText}`
            );

            const data: TJobListItems = await response.json();
            setJobItems(data.jobItems);
        };

        fetchData();
    }, [searchText]);

    return (
        <>
            <Background />

            <Header searchText={searchText} setSearchText={setSearchText} />

            <Container jobItems={jobItems} />

            <Footer />
        </>
    );
}

export default App;
