import React, { useState } from 'react';
import GameList from '../components/GameList';

const Search: React.FC = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);

    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Implement search logic here, possibly calling an API to fetch results based on the query
        // setResults(fetchedResults);
    };

    return (
        <div>
            <h1>Search for Games</h1>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by title or genre"
                />
                <button type="submit">Search</button>
            </form>
            <GameList games={results} />
        </div>
    );
};

export default Search;