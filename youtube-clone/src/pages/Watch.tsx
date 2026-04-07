import React from 'react';
import { useParams } from 'react-router-dom';
import Player from '../components/Player';
import { fetchVideoDetails } from '../services/api';

const Watch: React.FC = () => {
    const { videoId } = useParams<{ videoId: string }>();
    const [videoDetails, setVideoDetails] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const getVideoDetails = async () => {
            const details = await fetchVideoDetails(videoId);
            setVideoDetails(details);
            setLoading(false);
        };

        getVideoDetails();
    }, [videoId]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <Player videoId={videoId} />
            <h1>{videoDetails.title}</h1>
            <p>{videoDetails.description}</p>
            {/* Comments section can be added here */}
        </div>
    );
};

export default Watch;