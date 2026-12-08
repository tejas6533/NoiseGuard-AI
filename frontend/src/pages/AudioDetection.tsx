
import { useState } from "react";
import {
    AudioLines,
    Upload,
    FileAudio,
    Loader2,
    CheckCircle2,
    AlertTriangle,
    ShieldCheck,
    ShieldAlert
} from "lucide-react";

import {
    analyzeAudio,
    type AudioAnalysisResponse
} from "../services/api";

function AudioDetection() {
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [result, setResult] = useState<AudioAnalysisResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleFileChange = (file: File | null) => {
        setAudioFile(file);
        setResult(null);
        setError("");

        if (file) {
            const allowedExtensions = [".wav", ".mp3", ".flac", ".ogg"];
            const extension = file.name
                .substring(file.name.lastIndexOf("."))
                .toLowerCase();

            if (!allowedExtensions.includes(extension)) {
                setAudioFile(null);
                setError("Only WAV, MP3, FLAC and OGG files are allowed.");
                return;
            }

            if (file.size > 10 * 1024 * 1024) {
                setAudioFile(null);
                setError("Audio file size must be below 10 MB.");
            }
        }
    };

    const handleAnalyze = async () => {
        if (!audioFile) {
            setError("Please select an audio file first.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await analyzeAudio(audioFile);
            setResult(response);
        } catch (err: unknown) {
            if (typeof err === "object" && err !== null && "response" in err) {
                const apiError = err as {
                    response?: {
                        data?: { error?: string };
                    };
                };

                setError(
                    apiError.response?.data?.error ||
                    "Audio analysis failed. Please try again."
                );
            } else {
                setError("Unable to connect to the backend.");
            }
        } finally {
            setLoading(false);
        }
    };

    const isFake = result?.prediction === "fake";

    return (
        <div className="page-content audio-page">

            <div className="page-heading">
                <div>
                    <h1>Audio Deepfake Detection</h1>
                    <p>
                        Detect whether an audio recording is genuine
                        or AI-generated using machine learning.
                    </p>
                </div>
            </div>

            <div className="audio-upload-card">

                <div className="audio-icon">
                    <AudioLines size={32} />
                </div>

                <h2>Upload Audio File</h2>

                <p>
                    Supported formats: WAV, MP3, FLAC and OGG
                </p>

                <label className="audio-file-label">
                    <Upload size={20} />
                    Choose Audio File

                    <input
                        type="file"
                        accept=".wav,.mp3,.flac,.ogg,audio/*"
                        hidden
                        onChange={(event) =>
                            handleFileChange(
                                event.target.files?.[0] || null
                            )
                        }
                    />
                </label>

                {audioFile && (
                    <div className="selected-audio">
                        <FileAudio size={20} />
                        <span>{audioFile.name}</span>
                        <small>
                            {(audioFile.size / (1024 * 1024)).toFixed(2)} MB
                        </small>
                    </div>
                )}

                <button
                    className="primary-btn audio-analyze-btn"
                    onClick={handleAnalyze}
                    disabled={!audioFile || loading}
                >
                    {loading ? (
                        <>
                            <Loader2 className="audio-spinner" size={18} />
                            Analyzing Audio...
                        </>
                    ) : (
                        "Detect Audio"
                    )}
                </button>

                {error && (
                    <div className="audio-error">
                        <AlertTriangle size={18} />
                        {error}
                    </div>
                )}

            </div>

            {result && (
                <div className="audio-results">

                    <div className="audio-result-heading">
                        <div>
                            <h2>Detection Results</h2>
                            <p>{result.file_name}</p>
                        </div>

                        <span className="audio-success">
                            <CheckCircle2 size={16} />
                            Analysis Completed
                        </span>
                    </div>

                    <div className={`audio-prediction-card ${isFake ? "fake-result" : "real-result"}`}>
                        {isFake ? (
                            <ShieldAlert size={42} />
                        ) : (
                            <ShieldCheck size={42} />
                        )}

                        <div>
                            <span>Detection Result</span>
                            <h2>{result.result}</h2>
                            <p>
                                {isFake
                                    ? "The model detected patterns associated with AI-generated audio."
                                    : "The model detected patterns associated with genuine audio."
                                }
                            </p>
                        </div>
                    </div>

                    <div className="audio-metrics-grid">

                        <div className="audio-metric-card">
                            <span>Prediction Confidence</span>
                            <h2>{result.confidence.toFixed(2)}%</h2>
                        </div>

                        <div className="audio-metric-card">
                            <span>Audio Duration</span>
                            <h2>{result.duration} sec</h2>
                        </div>

                        <div className="audio-metric-card">
                            <span>Sample Rate</span>
                            <h2>
                                {result.sample_rate.toLocaleString()} Hz
                            </h2>
                        </div>

                        <div className="audio-metric-card">
                            <span>Model Test Accuracy</span>
                            <h2>{result.model_accuracy.toFixed(2)}%</h2>
                        </div>

                    </div>

                    <div className="audio-information">
                        <AudioLines size={22} />
                        <div>
                            <h3>Model Information</h3>
                            <p>
                                Random Forest classifier trained using
                                MFCC and audio signal features.
                            </p>
                        </div>
                    </div>

                    <div className="audio-disclaimer">
                        <AlertTriangle size={18} />
                        <p>{result.note}</p>
                    </div>

                </div>
            )}

        </div>
    );
}

export default AudioDetection;
