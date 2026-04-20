import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getGameDetails } from '../services/api';
import { Game } from '../types';

const GameDetails: React.FC = () => {
    const { gameId } = useParams<{ gameId: string }>();
    const [game, setGame] = useState<Game | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGameDetails = async () => {
            try {
                const data = await getGameDetails(gameId);
                setGame(data);
            } catch (err) {
                setError('Failed to fetch game details');
            } finally {
                setLoading(false);
            }
        };

        fetchGameDetails();
    }, [gameId]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            {game ? (
                <>
                    <h1>{game.title}</h1>
                    <p>{game.description}</p>
                    <h2>System Requirements</h2>
                    <ul>
                        {game.systemRequirements.map((req, index) => (
                            <li key={index}>{req}</li>
                        ))}
                    </ul>
                    <a href={game.downloadLink} className="download-button">Download</a>
                </>
            ) : (
                <div>Game not found</div>
            )}
        </div>
    );
};

export default GameDetails;