import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/VideoCard';
import { Video } from '../types';

const Home: React.FC = () => {
    const videos: Video[] = []; // This should be replaced with actual data fetching logic

    return (
        <div className="home">
            <Header />
            <div className="content">
                <Sidebar />
                <div className="video-list">
                    {videos.map(video => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;