import React from 'react';

const Header: React.FC = () => {
    return (
        <header>
            <div className="logo">YouTube Clone</div>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/upload">Upload</a></li>
                    <li><a href="/search">Search</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;