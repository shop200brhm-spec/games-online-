import React from 'react';
import GameList from '../components/GameList';
import Header from '../components/Header';

const Home: React.FC = () => {
    return (
        <div>
            <Header />
            <h1>Welcome to the Game Download Site</h1>
            <h2>Featured Games</h2>
            <GameList />
        </div>
    );
};

export default Home;