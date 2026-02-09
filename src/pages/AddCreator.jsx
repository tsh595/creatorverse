import React, { useState } from 'react';
import { supabase } from '../client';
import { useNavigate } from 'react-router-dom';

const AddCreator = () => {
    const navigate = useNavigate();
    const [create, setCreate] = useState({name: "", url: "", description: "", imageURL: ""});

    const handleChange = (event) => {
        const {name, value} = event.target;
        setCreate( (prev) => ({...prev, [name]: value}));
    }

    const createCreator = async (event) => {
        event.preventDefault();
        await supabase.from('creators').insert({
            name: create.name,
            url: create.url,
            description: create.description,
            imageURL: create.imageURL
        });
        navigate('/'); // Redirect to home
    }

    return (
        <div>
            <h2 style={{color: 'var(--primary)'}}>Add New Comedian</h2>
            <form onSubmit={createCreator}>
                <label>Name</label>
                <input type="text" id="name" name="name" onChange={handleChange} required />

                <label>Image URL</label>
                <input type="text" id="imageURL" name="imageURL" onChange={handleChange} />

                <label>Description</label>
                <textarea name="description" rows="3" onChange={handleChange} required></textarea>

                <label>Channel URL</label>
                <input type="text" id="url" name="url" onChange={handleChange} required />

                <button type="submit">Submit Comedian</button>
            </form>
        </div>
    )
}

export default AddCreator;