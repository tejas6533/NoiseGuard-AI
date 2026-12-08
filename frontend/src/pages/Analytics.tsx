
import { useEffect, useState } from "react";
import {
    Activity,
    Image as ImageIcon,
    TrendingUp,
    BarChart3
} from "lucide-react";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

import {
    getAnalysisHistory,
    type HistoryRecord
} from "../services/api";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function Analytics() {
    const [records, setRecords] = useState<HistoryRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        const loadAnalytics = async () => {
            try {
                const data = await getAnalysisHistory();

                if (!cancelled) {
                    setRecords(data);
                }
            } catch {
                if (!cancelled) {
                    setError("Unable to load analytics. Check Django backend.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        loadAnalytics();

        return () => {
            cancelled = true;
        };
    }, []);

    const average = (key: keyof HistoryRecord) => {
        if (records.length === 0) return "0.00";

        const total = records.reduce(
            (sum, record) => sum + Number(record[key]),
            0
        );

        return (total / records.length).toFixed(2);
    };

    const chartRecords = [...records].slice(0, 10).reverse();

    const labels = chartRecords.map(
        (record) => record.image_name
    );

    const noiseChartData = {
        labels,
        datasets: [
            {
                label: "Noise Mean",
                data: chartRecords.map((record) => record.noise_mean),
                borderColor: "#4568f5",
                backgroundColor: "#4568f5",
                tension: 0.4
            },
            {
                label: "Noise Standard Deviation",
                data: chartRecords.map((record) => record.noise_std),
                borderColor: "#10b981",
                backgroundColor: "#10b981",
                tension: 0.4
            }
        ]
    };

    const sharpnessChartData = {
        labels,
        datasets: [
            {
                label: "Image Sharpness",
                data: chartRecords.map((record) => record.sharpness),
                backgroundColor: "#8b5cf6",
                borderRadius: 6
            }
        ]
    };

    if (loading) {
        return <div className="page-content">Loading analytics...</div>;
    }

    return (
        <div className="page-content">
            <div className="page-heading">
                <div>
                    <h1>Analytics Dashboard</h1>
                    <p>Overview of your image noise analysis results.</p>
                </div>
            </div>

            {error && <p className="error-text">{error}</p>}

            <div className="analytics-grid">
                <div className="analytics-card">
                    <div className="analytics-icon blue">
                        <ImageIcon />
                    </div>
                    <p>Total Images Analyzed</p>
                    <h2>{records.length}</h2>
                </div>

                <div className="analytics-card">
                    <div className="analytics-icon green">
                        <Activity />
                    </div>
                    <p>Average Noise Mean</p>
                    <h2>{average("noise_mean")}</h2>
                </div>

                <div className="analytics-card">
                    <div className="analytics-icon orange">
                        <BarChart3 />
                    </div>
                    <p>Average Noise Variance</p>
                    <h2>{average("noise_variance")}</h2>
                </div>

                <div className="analytics-card">
                    <div className="analytics-icon purple">
                        <TrendingUp />
                    </div>
                    <p>Average Sharpness</p>
                    <h2>{average("sharpness")}</h2>
                </div>
            </div>

            {records.length === 0 ? (
                <div className="empty-history">
                    <BarChart3 size={35} />
                    <h3>No analytics available</h3>
                    <p>Analyze some images to generate analytics charts.</p>
                </div>
            ) : (
                <div className="analytics-charts">
                    <div className="chart-card">
                        <h2>Noise Metrics Comparison</h2>
                        <p>Noise mean and standard deviation across recent images.</p>
                        <div className="chart-container">
                            <Line
                                data={noiseChartData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: {
                                        legend: { position: "top" }
                                    }
                                }}
                            />
                        </div>
                    </div>

                    <div className="chart-card">
                        <h2>Image Sharpness Analysis</h2>
                        <p>Sharpness measurements across recent images.</p>
                        <div className="chart-container">
                            <Bar
                                data={sharpnessChartData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: {
                                        legend: { position: "top" }
                                    }
                                }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Analytics;
