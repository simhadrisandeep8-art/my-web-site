import React from 'react';

interface VideoCardProps {
    title: string;
    thumbnail: string;
    views: number;
    uploadDate: string;
}

const VideoCard: React.FC<VideoCardProps> = ({ title, thumbnail, views, uploadDate }) => {
    return (
        <div className="video-card">
            <img src={thumbnail} alt={title} className="video-thumbnail" />
            <h3 className="video-title">{title}</h3>
            <p className="video-info">{views} views • {uploadDate}</p>
        </div>
    );
};

export default VideoCard;