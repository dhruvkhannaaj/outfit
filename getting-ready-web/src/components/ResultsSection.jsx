import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, PlayCircle } from 'lucide-react';

export default function ResultsSection({ result, onReset }) {
    if (!result) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel"
            style={{ padding: '2rem', maxWidth: '800px', margin: '2rem auto' }}
        >
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', background: 'linear-gradient(to right, #c471ed, #f64f59)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Your Perfect Look
            </h2>

            <div style={{ display: 'grid', gap: '2rem', md: { gridTemplateColumns: '1fr 1fr' } }}>

                {/* Hairstyle Section */}
                <div>
                    <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Recommendation: {result.hairstyleName}</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{result.description}</p>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ marginBottom: '0.5rem' }}>Tutorial Video</h4>
                        <div style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
                            {/* Embed YouTube Video */}
                            <iframe
                                width="100%"
                                height="250"
                                src={`https://www.youtube.com/embed/${result.videoId}`}
                                title="Hairstyle Tutorial"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '0.5rem' }}>Reference Photo</h4>
                        <img src={result.referenceImage} alt="Hairstyle Reference" style={{ width: '100%', borderRadius: '12px' }} />
                    </div>
                </div>

                {/* Styling Tips */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px' }}>
                    <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>Styling Tips</h3>
                    <ul style={{ paddingLeft: '1.2rem', lineHeight: '1.6' }}>
                        {result.tips.map((tip, idx) => (
                            <li key={idx} style={{ marginBottom: '0.5rem' }}>{tip}</li>
                        ))}
                    </ul>

                    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                        <button className="btn-primary" onClick={onReset} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 auto' }}>
                            <RefreshCw size={18} /> Create Another Look
                        </button>
                    </div>
                </div>

            </div>
        </motion.div>
    );
}
