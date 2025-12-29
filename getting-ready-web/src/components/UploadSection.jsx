import React, { useCallback } from 'react';
import { Upload } from 'lucide-react';

export default function UploadSection({ onUpload, userImage, type = "user" }) {
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            onUpload(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            onUpload(file);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '1rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>
                {type === 'user' ? 'Your Photo' : 'Your Clothes'}
            </h3>

            <div
                className="upload-zone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => document.getElementById(`file-${type}`).click()}
            >
                {userImage ? (
                    <div style={{ position: 'relative', height: '200px', display: 'flex', justifyContent: 'center' }}>
                        <img
                            src={userImage}
                            alt="Preview"
                            style={{ maxHeight: '100%', objectFit: 'contain' }}
                        />
                    </div>
                ) : (
                    <div style={{ padding: '2rem 0', color: 'var(--text-muted)' }}>
                        <Upload size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <p>Click or Drag photo here</p>
                    </div>
                )}

                <input
                    type="file"
                    id={`file-${type}`}
                    style={{ display: 'none' }}
                    accept="image/*"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
}
