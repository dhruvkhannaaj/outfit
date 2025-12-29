import React, { useState } from 'react';
import UploadSection from './components/UploadSection';
import ResultsSection from './components/ResultsSection';
import WardrobeSection from './components/WardrobeSection';
import { Sparkles } from 'lucide-react';

function App() {
    const [userImage, setUserImage] = useState(null);
    const [clothesImage, setClothesImage] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const handleUserUpload = (file) => {
        setUserImage(URL.createObjectURL(file));
    };

    const handleClothesUpload = (file) => {
        setClothesImage(URL.createObjectURL(file));
    };

    const handleWardrobeSelect = (imgData) => {
        setClothesImage(imgData);
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const startAnalysis = () => {
        if (!userImage || !clothesImage) return;

        setIsAnalyzing(true);

        // Mock AI Analysis Delay
        setTimeout(() => {
            setIsAnalyzing(false);
            setResult({
                hairstyleName: "The Textured Messy Bun",
                description: "Based on the casual vibe of your outfit and your face shape, a textured messy bun creates a balanced, effortless look that highlights your neckline.",
                videoId: "ywdjwZ2rRyo", // Example YouTube ID for messy bun tutorial
                referenceImage: "https://images.unsplash.com/photo-1519699047748-40ba5266f2bd?q=80&w=600&auto=format&fit=crop",
                tips: [
                    "Use a texturizing spray before pulling hair back.",
                    "Leave a few face-framing strands loose.",
                    "Pair this look with minimal jewelry to match the outfit's simplicity."
                ]
            });
        }, 2500);
    };

    return (
        <div style={{ padding: '2rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #a0a0a0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Getting Ready
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>AI-Powered Style & Hairstyle Recommendations</p>
            </header>

            {!result && (
                <>
                    <div className="grid-layout">
                        <UploadSection
                            type="user"
                            userImage={userImage}
                            onUpload={handleUserUpload}
                        />
                        <UploadSection
                            type="clothes"
                            userImage={clothesImage}
                            onUpload={handleClothesUpload}
                        />
                    </div>

                    <div style={{ textAlign: 'center', margin: '2rem 0' }}>
                        <button
                            className="btn-primary"
                            onClick={startAnalysis}
                            disabled={!userImage || !clothesImage || isAnalyzing}
                            style={{ fontSize: '1.2rem', padding: '1rem 3rem' }}
                        >
                            {isAnalyzing ? (
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Sparkles className="spin" /> Analyzing...
                                </span>
                            ) : (
                                "Generate Look"
                            )}
                        </button>
                    </div>

                    <WardrobeSection onSelect={handleWardrobeSelect} />
                </>
            )}

            {result && (
                <ResultsSection result={result} onReset={() => setResult(null)} />
            )}
        </div>
    );
}

export default App;
