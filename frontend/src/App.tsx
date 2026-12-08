
import { useState } from "react";

import {
    LayoutDashboard,
    ScanSearch,
    ShieldCheck,
    Settings,
    Activity,
    History as HistoryIcon,
    ChartNoAxesCombined,
    AudioLines
} from "lucide-react";

import NoiseDetection from "./pages/NoiseDetection";
import AudioDetection from "./pages/AudioDetection";
import History from "./pages/History";
import Analytics from "./pages/Analytics";

import "./App.css";

function App() {
    const [activePage, setActivePage] = useState("Dashboard");

    const navClass = (page: string) =>
        activePage === page ? "nav-item active" : "nav-item";

    return (
        <div className="app-layout">
            <aside className="sidebar">

                <div className="brand">
                    <div className="brand-icon">
                        <Activity />
                    </div>
                    <div>
                        <h2>NoiseGuard AI</h2>
                        <span>MEDIA FORENSICS</span>
                    </div>
                </div>

                <p className="menu-label">MAIN MENU</p>

                <button className={navClass("Dashboard")} onClick={() => setActivePage("Dashboard")}>
                    <LayoutDashboard size={19} />
                    Dashboard
                </button>

                <button className={navClass("Detection")} onClick={() => setActivePage("Detection")}>
                    <ScanSearch size={19} />
                    Image Detection
                </button>

                <button className={navClass("Audio")} onClick={() => setActivePage("Audio")}>
                    <AudioLines size={19} />
                    Audio Detection
                </button>

                <button className={navClass("History")} onClick={() => setActivePage("History")}>
                    <HistoryIcon size={19} />
                    Analysis History
                </button>

                <button className={navClass("Analytics")} onClick={() => setActivePage("Analytics")}>
                    <ChartNoAxesCombined size={19} />
                    Analytics
                </button>

                <div className="sidebar-bottom">
                    <button className={navClass("Settings")} onClick={() => setActivePage("Settings")}>
                        <Settings size={19} />
                        Settings
                    </button>

                    <div className="system-status">
                        <ShieldCheck size={19} />
                        <span>Analysis Engine Ready</span>
                    </div>
                </div>
            </aside>

            <main className="main-area">

                <header className="top-header">
                    <span>NoiseGuard AI Forensic Analysis System</span>
                    <div className="profile">TG</div>
                </header>

                {activePage === "Detection" ? (
                    <NoiseDetection />
                ) : activePage === "Audio" ? (
                    <AudioDetection />
                ) : activePage === "History" ? (
                    <History />
                ) : activePage === "Analytics" ? (
                    <Analytics />
                ) : activePage === "Settings" ? (
                    <div className="page-content">
                        <div className="page-heading">
                            <div>
                                <h1>Settings</h1>
                                <p>Application information and configuration.</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <Settings size={25} />
                            <h3>NoiseGuard AI</h3>
                            <p>Media Forensics Platform</p>
                            <p>Backend: Django REST Framework</p>
                            <p>Frontend: React + TypeScript</p>
                            <p>Image Processing: OpenCV</p>
                            <p>Audio Detection: Random Forest + Librosa</p>
                        </div>
                    </div>
                ) : (
                    <div className="page-content">

                        <div className="page-heading">
                            <div>
                                <h1>Dashboard</h1>
                                <p>Image and audio forensic analysis overview.</p>
                            </div>
                        </div>

                        <div className="welcome-card">
                            <Activity size={35} />

                            <h2>Welcome to NoiseGuard AI</h2>

                            <p>
                                Analyze image noise patterns and detect
                                potential AI-generated audio using machine learning.
                            </p>

                            <button
                                className="primary-btn"
                                onClick={() => setActivePage("Detection")}
                            >
                                Start Image Analysis
                            </button>

                            <button
                                className="primary-btn"
                                onClick={() => setActivePage("Audio")}
                            >
                                Start Audio Detection
                            </button>
                        </div>

                        <div className="info-grid">

                            <div className="info-card">
                                <ScanSearch />
                                <h3>Image Analysis</h3>
                                <p>Inspect image noise patterns and generate noise maps.</p>
                            </div>

                            <div className="info-card">
                                <AudioLines />
                                <h3>Audio Deepfake Detection</h3>
                                <p>Classify uploaded audio as genuine or AI-generated.</p>
                            </div>

                            <div className="info-card">
                                <ShieldCheck />
                                <h3>Media Forensics</h3>
                                <p>Review media signals to support further investigation.</p>
                            </div>

                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}

export default App;
