import { useEffect, useState } from 'react';

export default function SearchForm() {
    const [searchText, setSearchText] = useState('');
    const [jobItems, setJobItems] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            if (!searchText) return;

            const response = await fetch(
                `https://bytegrad.com/course-assets/projects/rmtdev/api/data?search=${searchText}`
            );

            const data = await response.json();
            console.log(jobItems);
            setJobItems(data.jobItems);
        };

        fetchData();
    }, [searchText, jobItems]);

    return (
        <form onSubmit={e => e.preventDefault()} action='#' className='search'>
            <button type='submit'>
                <i className='fa-solid fa-magnifying-glass'></i>
            </button>

            <input
                onChange={e => setSearchText(e.target.value)}
                value={searchText}
                spellCheck='false'
                type='text'
                required
                placeholder='Find remote developer jobs...'
            />
        </form>
    );
}
