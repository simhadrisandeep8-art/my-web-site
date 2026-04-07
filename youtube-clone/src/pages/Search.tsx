import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import VideoCard from '../components/VideoCard';

const Search: React.FC = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('q');
    const [videos, setVideos] = useState<any[]>([]);

    // Simulate fetching search results
    React.useEffect(() => {
        if (query) {
            // Fetch videos based on the search query
            // This is a placeholder for the actual API call
            const fetchVideos = async () => {
                // Replace with actual API call
                const response = await fetch(`/api/search?q=${query}`);
                const data = await response.json();
                setVideos(data.videos);
            };
            fetchVideos();
        }
    }, [query]);

    return (
        <div>
            <h1>Search Results for "{query}"</h1>
            <div className="video-list">
                {videos.map(video => (
                    <VideoCard key={video.id} video={video} />
                ))}
            </div>
        </div>
    );
};

export default Search;