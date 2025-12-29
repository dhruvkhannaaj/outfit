import React, { useEffect, useState } from 'react';
import { getClothes, saveCloth, deleteCloth } from '../utils/db';
import { Plus, Trash2 } from 'lucide-react';

export default function WardrobeSection({ onSelect }) {
    const [clothes, setClothes] = useState([]);

    useEffect(() => {
        loadClothes();
    }, []);

    async function loadClothes() {
        const items = await getClothes();
        // Sort by newest
        setClothes(items.reverse());
    }

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        await saveCloth(file);
        await loadClothes();
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (confirm('Remove this item from wardrobe?')) {
            await deleteCloth(id);
            await loadClothes();
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2>My Wardrobe</h2>
                <label className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> Add New Item
                    <input type="file" hidden onChange={handleUpload} accept="image/*" />
                </label>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                gap: '1rem'
            }}>
                {clothes.map((item) => (
                    <div
                        key={item.id}
                        className="glass-panel"
                        style={{
                            padding: '0.5rem',
                            cursor: 'pointer',
                            position: 'relative',
                            transition: 'transform 0.2s',
                        }}
                        onClick={() => onSelect(item.item)}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <div style={{ aspectRatio: '1', overflow: 'hidden', borderRadius: '8px' }}>
                            <img src={item.item} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <button
                            onClick={(e) => handleDelete(e, item.id)}
                            style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                background: 'rgba(0,0,0,0.6)',
                                border: 'none',
                                color: '#fff',
                                borderRadius: '50%',
                                width: '24px',
                                height: '24px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <Trash2 size={12} />
                        </button>
                    </div>
                ))}

                {clothes.length === 0 && (
                    <p style={{ color: 'var(--text-muted)', gridColumn: '1/-1', textAlign: 'center', padding: '2rem' }}>
                        Your wardrobe is empty. Add some clothes!
                    </p>
                )}
            </div>
        </div>
    );
}
