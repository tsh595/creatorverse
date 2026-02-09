import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({ id, name, url, description, imageURL }) => {

    // Function to handle broken images
    const handleImageError = (e) => {
        e.target.src = "https://placehold.co/600x400/1a1a1a/FFD700?text=No+Image"; // A nice dark placeholder
    };

    return (
        <article className="creator-card">
            <div className="card-header">
                {/* ADD THIS LOGIC HERE */}
                <img
                    src={imageURL}
                    alt={name}
                    onError={(e) => {
                        // If the URL you entered in the Edit form is broken,
                        // this will show the placeholder instead of a blank space
                        e.target.src = "https://picsum.photos/400/200";
                    }}
                />
            </div>
            <div className="card-body">
                <div>
                    <h3>{name}</h3>
                    <p className="description">{description}</p>
                </div>
                <div className="card-actions">
                    {/* Accessible Buttons with Icons */}
                    <a href={url} target="_blank" rel="noopener noreferrer" className="btn-watch" aria-label={`Watch ${name}`}>
                        📺 Watch
                    </a>
                    <Link to={`/creator/${id}`} className="btn-info" aria-label={`View info for ${name}`}>
                        ℹ️ Info
                    </Link>
                    <Link to={`/edit/${id}`} className="btn-edit" aria-label={`Edit ${name}`}>
                        ✏️ Edit
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default Card;