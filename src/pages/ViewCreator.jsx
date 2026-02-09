import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

const ViewCreator = () => {
    const { id } = useParams();
    const [creator, setCreator] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const getCreator = async () => {
            const { data } = await supabase.from('creators').select().eq('id', id).single();
            setCreator(data);
        }
        getCreator();
    }, [id]);

    const deleteCreator = async (event) => {
        event.preventDefault();
        await supabase.from('creators').delete().eq('id', id);
        navigate('/'); // Go back home after delete
    }

    if (!creator) return <h2>Loading...</h2>;

    return (
        <article style={{border: '2px solid var(--primary)', padding: '2rem'}}>
            <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h1 style={{color: 'var(--primary)', margin:0}}>{creator.name}</h1>
                <div>
                    <Link to={`/edit/${creator.id}`} role="button" className="secondary" style={{marginRight: '10px'}}>Edit</Link>
                    <button onClick={deleteCreator} style={{backgroundColor: 'red', borderColor:'red'}}>Delete</button>
                </div>
            </header>

            <div style={{display:'flex', gap:'2rem', flexWrap: 'wrap', marginTop: '20px'}}>
                <img src={creator.imageURL} alt={creator.name} style={{maxWidth: '400px', borderRadius: '10px', boxShadow: '0 0 15px rgba(255,215,0,0.3)'}}/>
                <div>
                    <h3>About the Legend:</h3>
                    <p style={{fontSize: '1.2rem'}}>{creator.description}</p>
                    <a href={creator.url} target="_blank" role="button" className="contrast">Visit Channel 🔗</a>
                </div>
            </div>
        </article>
    );
};

export default ViewCreator;