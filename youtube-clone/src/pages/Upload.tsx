import React, { useState } from 'react';

const Upload: React.FC = () => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [title, setTitle] = useState<string>('');
    const [description, setDescription] = useState<string>('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setVideoFile(event.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!videoFile || !title || !description) {
            alert('Please fill in all fields and select a video file.');
            return;
        }

        const formData = new FormData();
        formData.append('video', videoFile);
        formData.append('title', title);
        formData.append('description', description);

        // Call your API to upload the video
        // await api.uploadVideo(formData);

        alert('Video uploaded successfully!');
        // Reset the form
        setVideoFile(null);
        setTitle('');
        setDescription('');
    };

    return (
        <div>
            <h1>Upload Video</h1>
            <input type="file" accept="video/*" onChange={handleFileChange} />
            <input
                type="text"
                placeholder="Video Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                placeholder="Video Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button onClick={handleUpload}>Upload</button>
        </div>
    );
};

export default Upload;