import React from 'react';

interface DownloadCardProps {
    title: string;
    description: string;
    downloadLink: string;
}

const DownloadCard: React.FC<DownloadCardProps> = ({ title, description, downloadLink }) => {
    return (
        <div className="download-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={downloadLink} className="download-button">Download</a>
        </div>
    );
};

export default DownloadCard;