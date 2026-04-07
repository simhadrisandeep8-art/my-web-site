import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Watch from './pages/Watch';
import Upload from './pages/Upload';
import Search from './pages/Search';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Header />
        <div className="app__content">
          <Sidebar />
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/watch/:id" component={Watch} />
            <Route path="/upload" component={Upload} />
            <Route path="/search" component={Search} />
          </Switch>
        </div>
      </div>
    </Router>
  );
};

export default App;