
import { useState } from "react";

import {
    LayoutDashboard,
    ScanSearch,
    ShieldCheck,
    Settings,
    Activity,
    History as HistoryIcon,
    ChartNoAxesCombined
} from "lucide-react";

import NoiseDetection from "./pages/NoiseDetection";
import History from "./pages/History";
import Analytics from "./pages/Analytics";

import "./App.css";

function App() {
    const [activePage, setActivePage] = useState("Dashboard");

    return (
        <div className="app-layout">

            {/* Sidebar */}
            <aside className="sidebar">

                <div className="brand">
                    <div className="brand-icon">
                        <Activity />
                    </div>

                    <div>
                        <h2>NoiseGuard AI</h2>
                        <span>IMAGE FORENSICS</span>
                    </div>
                </div>

                <p className="menu-label">MAIN MENU</p>

                {/* Dashboard */}
                <button
                    className={
                        activePage === "Dashboard"
                            ? "nav-item active"
                            : "nav-item"
                    }
                    onClick={() => setActivePage("Dashboard")}
                >
                    <LayoutDashboard size={19} />
                    Dashboard
                </button>

                {/* Noise Detection */}
                <button
                    className={
                        activePage === "Detection"
                            ? "nav-item active"
                            : "nav-item"
                    }
                    onClick={() => setActivePage("Detection")}
                >
                    <ScanSearch size={19} />
                    Noise Detection
                </button>

                {/* Analysis History */}
                <button
                    className={
                        activePage === "History"
                            ? "nav-item active"
                            : "nav-item"
                    }
                    onClick={() => setActivePage("History")}
                >
                    <HistoryIcon size={19} />
                    Analysis History
                </button>

                {/* Analytics */}
                <button
                    className={
                        activePage === "Analytics"
                            ? "nav-item active"
                            : "nav-item"
                    }
                    onClick={() => setActivePage("Analytics")}
                >
                    <ChartNoAxesCombined size={19} />
                    Analytics
                </button>

                {/* Sidebar Bottom */}
                <div className="sidebar-bottom">

                    <button
                        className={
                            activePage === "Settings"
                                ? "nav-item active"
                                : "nav-item"
                        }
                        onClick={() => setActivePage("Settings")}
                    >
                        <Settings size={19} />
                        Settings
                    </button>

                    <div className="system-status">
                        <ShieldCheck size={19} />
                        <span>Analysis Engine Ready</span>
                    </div>

                </div>
            </aside>

            {/* Main Content */}
            <main className="main-area">

                <header className="top-header">
                    <span>Deepfake Noise Detection System</span>
                    <div className="profile">TG</div>
                </header>

                {/* Noise Detection */}
                {activePage === "Detection" ? (

                    <NoiseDetection />

                ) : activePage === "History" ? (

                    /* Analysis History */
                    <History />

                ) : activePage === "Analytics" ? (

                    /* Analytics Dashboard */
                    <Analytics />

                ) : activePage === "Settings" ? (

                    /* Settings */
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

                            <p>Image Forensics Platform</p>
                            <p>Backend: Django REST Framework</p>
                            <p>Frontend: React + TypeScript</p>
                            <p>Image Processing: OpenCV</p>
                        </div>

                    </div>

                ) : (

                    /* Dashboard */
                    <div className="page-content">

                        <div className="page-heading">
                            <div>
                                <h1>Dashboard</h1>
                                <p>Image forensic noise analysis overview.</p>
                            </div>
                        </div>

                        <div className="welcome-card">

                            <Activity size={35} />

                            <h2>Welcome to NoiseGuard AI</h2>

                            <p>
                                Analyze image noise patterns and visualize
                                residual artifacts using OpenCV.
                            </p>

                            <button
                                className="primary-btn"
                                onClick={() => setActivePage("Detection")}
                            >
                                Start Noise Analysis
                            </button>

                        </div>

                        <div className="info-grid">

                            <div className="info-card">
                                <ScanSearch />
                                <h3>Noise Analysis</h3>
                                <p>Extract image noise measurements.</p>
                            </div>

                            <div className="info-card">
                                <Activity />
                                <h3>Residual Analysis</h3>
                                <p>Visualize pixel-level residual intensity.</p>
                            </div>

                            <div className="info-card">
                                <ShieldCheck />
                                <h3>Image Forensics</h3>
                                <p>
                                    Inspect image patterns for further
                                    investigation.
                                </p>
                            </div>

                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}

export default App;
