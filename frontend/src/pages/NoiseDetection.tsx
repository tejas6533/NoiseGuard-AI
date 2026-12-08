
import { useState } from "react";
import {
    Upload,
    Image,
    Activity,
    Loader2,
    Download,
    FileText,
} from "lucide-react";

import {
    analyzeImage,
    type AnalysisResponse,
} from "../services/api";

import { downloadAnalysisReport } from "../services/reportUtils";
import { downloadPDFReport } from "../services/pdfReport";

function NoiseDetection() {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<AnalysisResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAnalyze = async () => {
        if (!file) {
            setError("Please select an image first.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setResult(null);

            const data = await analyzeImage(file);
            setResult(data);
        } catch {
            setError("Image analysis failed. Check Django backend.");
        } finally {
            setLoading(false);
        }
    };

    const handleCSVDownload = () => {
        if (!result) return;

        downloadAnalysisReport(
            result.image_name,
            result.analysis
        );
    };

    const handlePDFDownload = () => {
        if (!result) return;

        downloadPDFReport(
            result.image_name,
            result.analysis
        );
    };

    return (
        <div className="page-content">
            <div className="page-heading">
                <div>
                    <h1>Noise Detection</h1>
                    <p>Analyze image noise and forensic patterns.</p>
                </div>
            </div>

            <div className="upload-card">
                <div className="upload-icon">
                    <Upload size={30} />
                </div>

                <h2>Upload Image</h2>
                <p>Select a JPG, JPEG or PNG image for analysis.</p>

                <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={(e) => {
                        setFile(e.target.files?.[0] || null);
                        setResult(null);
                        setError("");
                    }}
                />

                {file && (
                    <p className="selected-file">
                        Selected: {file.name}
                    </p>
                )}

                <button
                    className="primary-btn"
                    onClick={handleAnalyze}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Loader2 className="spin" size={18} />
                            Analyzing...
                        </>
                    ) : (
                        <>
                            <Activity size={18} />
                            Analyze Image
                        </>
                    )}
                </button>

                {error && <p className="error-text">{error}</p>}
            </div>

            {result && (
                <>
                    <div className="results-heading">
                        <h2 className="section-heading">
                            Analysis Results
                        </h2>

                        <div className="report-buttons">
                            <button
                                className="primary-btn"
                                onClick={handleCSVDownload}
                            >
                                <Download size={18} />
                                Download CSV
                            </button>

                            <button
                                className="primary-btn pdf-btn"
                                onClick={handlePDFDownload}
                            >
                                <FileText size={18} />
                                Download PDF
                            </button>
                        </div>
                    </div>

                    <div className="metrics-grid">
                        {Object.entries(result.analysis).map(
                            ([key, value]) => (
                                <div className="metric-card" key={key}>
                                    <span>
                                        {key.replaceAll("_", " ")}
                                    </span>
                                    <h2>{value}</h2>
                                </div>
                            )
                        )}
                    </div>

                    <div className="heatmap-card">
                        <h2>
                            <Image size={20} />
                            Noise Residual Heatmap
                        </h2>

                        <img
                            src={result.heatmap_url}
                            alt="Noise residual heatmap"
                        />

                        <p>
                            Heatmap showing image residual intensity.
                            It is a visualization aid, not proof of manipulation.
                        </p>
                    </div>
                </>
            )}
        </div>
    );
}

export default NoiseDetection;
