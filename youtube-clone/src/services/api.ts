import axios from 'axios';

const API_BASE_URL = 'https://api.example.com'; // Replace with your actual API base URL

export const fetchVideos = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/videos`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching videos: ' + error.message);
    }
};

export const fetchVideoById = async (videoId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/videos/${videoId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching video: ' + error.message);
    }
};

export const fetchUserData = async (userId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/users/${userId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching user data: ' + error.message);
    }
};