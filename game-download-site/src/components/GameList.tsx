import React, { useEffect, useState } from 'react';
import DownloadCard from './DownloadCard';
import { Game } from '../types';

const GameList: React.FC = () => {
    const [games, setGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const response = await fetch('/api/games'); // Adjust the API endpoint as needed
                if (!response.ok) {
                    throw new Error('Failed to fetch games');
                }
                const data = await response.json();
                setGames(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="game-list">
            {games.map((game) => (
                <DownloadCard key={game.id} game={game} />
            ))}
        </div>
    );
};

export default GameList;