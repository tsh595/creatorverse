import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import { supabase } from '../client';

const ShowCreators = () => {
    const [creators, setCreators] = useState([]);

    useEffect(() => {
        const fetchCreators = async () => {
            // 1. SELECT all creators
            const { data, error } = await supabase
                .from('creators')
                .select();

            if (error) {
                console.error("Error fetching creators:", error);
            } else {
                console.log("Fetched Creators:", data); // Check your browser console for this!
                setCreators(data);
            }
        }
        fetchCreators();
    }, []);

    return (
        <div className="ShowCreators">
            <h2 style={{color: 'var(--primary)', textAlign: 'center', marginBottom:'2rem'}}>Top Tier Comedians</h2>
            {creators && creators.length > 0 ? (
                <div className="creator-grid">
                    {creators.map((creator) => (
                        <Card
                            key={creator.id}
                            id={creator.id}
                            name={creator.name}
                            url={creator.url}
                            description={creator.description}
                            imageURL={creator.imageURL}
                        />
                    ))}
                </div>
            ) : (
                <h3 style={{textAlign:'center'}}>No comedians found! 🎤</h3>
            )}
        </div>
    )
}

export default ShowCreators;