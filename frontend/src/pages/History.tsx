
import { useEffect, useState } from "react";
import { RefreshCw, History as HistoryIcon } from "lucide-react";
import { getAnalysisHistory, type HistoryRecord } from "../services/api";

function History() {
    const [records, setRecords] = useState<HistoryRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadHistory = async () => {
        try {
            setLoading(true);
            setError("");
            const data = await getAnalysisHistory();
            setRecords(data);
        } catch {
            setError("Unable to load analysis history. Check Django backend.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadHistory();
    }, []);

    return (
        <div className="page-content">
            <div className="page-heading history-heading">
                <div>
                    <h1>Analysis History</h1>
                    <p>Review your previously analyzed images.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={loadHistory}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            <div className="history-summary">
                <HistoryIcon size={24} />
                <div>
                    <h2>{records.length}</h2>
                    <p>Total image analyses</p>
                </div>
            </div>

            {loading ? (
                <p>Loading history...</p>
            ) : error ? (
                <p className="error-text">{error}</p>
            ) : records.length === 0 ? (
                <div className="empty-history">
                    <HistoryIcon size={35} />
                    <h3>No analysis history</h3>
                    <p>Upload an image to see your analysis records here.</p>
                </div>
            ) : (
                <div className="history-table-card">
                    <div className="table-scroll">
                        <table className="history-table">
                            <thead>
                                <tr>
                                    <th>Image Name</th>
                                    <th>Noise Mean</th>
                                    <th>Noise Std</th>
                                    <th>Variance</th>
                                    <th>Sharpness</th>
                                    <th>Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {records.map((record) => (
                                    <tr key={record.id}>
                                        <td>{record.image_name}</td>
                                        <td>{record.noise_mean}</td>
                                        <td>{record.noise_std}</td>
                                        <td>{record.noise_variance}</td>
                                        <td>{record.sharpness}</td>
                                        <td>
                                            {new Date(
                                                record.created_at
                                            ).toLocaleString("en-IN")}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

export default History;
