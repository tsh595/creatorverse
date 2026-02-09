import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

const EditCreator = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [create, setCreate] = useState({
        name: "",
        url: "",
        description: "",
        imageURL: "" // Use the exact name you found in Step 1
    });

    useEffect(() => {
        const getCreator = async () => {
            const { data } = await supabase.from('creators').select().eq('id', id).single();
            setCreate(data);
        }
        getCreator();
    }, [id]);

    const handleChange = (event) => {
        const {name, value} = event.target;
        setCreate( (prev) => ({...prev, [name]: value}));
    }

    const updateCreator = async (event) => {
        event.preventDefault();

        const { error } = await supabase
            .from('creators')
            .update({
                name: create.name,
                url: create.url,
                description: create.description,
                imageURL: create.imageURL // Must match database column exactly
            })
            .eq('id', id);

        if (error) {
            console.log("Update failed:", error.message);
        } else {
            window.location = "/"; // Refresh to home page
        }
    }

    const deleteCreator = async (event) => {
        event.preventDefault();
        await supabase.from('creators').delete().eq('id', id);
        navigate('/');
    }

    return (
        <div>
            <h2 style={{color: 'var(--primary)'}}>Edit Comedian</h2>
            <form onSubmit={updateCreator}>
                <label>Name</label>
                <input type="text" name="name" value={create.name} onChange={handleChange} />

                <label>Image URL</label>
                <input
                    type="text"
                    name="imageURL" // This must match the state key
                    value={create.imageURL || ''} // The || '' prevents the uncontrolled input error
                    onChange={handleChange}
                />

                <label>Description</label>
                <textarea name="description" rows="3" value={create.description} onChange={handleChange}></textarea>

                <label>Channel URL</label>
                <input type="text" name="url" value={create.url} onChange={handleChange} />

                {/* src/pages/EditCreator.jsx */}

                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    marginTop: '2rem',
                    alignItems: 'stretch' /* This forces identical height */
                }}>
                    <button type="submit" style={{ flex: 3, margin: 0 }}>
                        Update Comedian
                    </button>

                    <button
                        type="button"
                        className="delete-button"
                        onClick={deleteCreator}
                        style={{ flex: 1 }}
                    >
                        Delete
                    </button>
                </div>
            </form>
        </div>
    )
}

export default EditCreator;