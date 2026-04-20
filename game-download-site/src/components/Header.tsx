import React from 'react';

const Header: React.FC = () => {
    return (
        <header>
            <h1>Game Download Site</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/search">Search</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;