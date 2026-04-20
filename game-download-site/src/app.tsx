import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import GameDetails from './pages/GameDetails';
import Search from './pages/Search';
import Header from './components/Header';
import './styles/globals.css';

const App: React.FC = () => {
    return (
        <Router>
            <Header />
            <Switch>
                <Route path="/" exact component={Home} />
                <Route path="/game/:id" component={GameDetails} />
                <Route path="/search" component={Search} />
            </Switch>
        </Router>
    );
};

export default App;