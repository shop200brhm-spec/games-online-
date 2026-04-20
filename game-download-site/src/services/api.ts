import axios from 'axios';

const API_BASE_URL = 'https://api.example.com/games';

export const fetchGames = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching games: ' + error.message);
    }
};

export const fetchGameDetails = async (gameId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/${gameId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching game details: ' + error.message);
    }
};