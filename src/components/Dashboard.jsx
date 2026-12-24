
import { useState, lazy, Suspense } from "react";

import Widget from "./Widget";
import ErrorBoundary from "./ErrorBoundary";
import SettingsModal from "./SettingsModal";

import useTheme from "../hooks/useTheme";
import useLocalStorage from "../hooks/useLocalStorage";

const Chart = lazy(() => import("./Chart"));

function Dashboard() {

    const { theme, toggleTheme } = useTheme();

    const [widgetOrder, setWidgetOrder] = useLocalStorage(
        "dashboard-widgets",
        ["revenue", "users", "orders", "broken"]
    );

    const [showSettings, setShowSettings] = useState(false);

    return (

        <div className="container py-5">

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

                <div>
                    <h1>My Dashboard</h1>
                    <p className="text-muted">
                        Welcome to your React Dashboard
                    </p>
                </div>

                <div className="d-flex gap-2">

                    <button
                        className="btn btn-outline-primary"
                        onClick={toggleTheme}
                    >
                        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => setShowSettings(true)}
                    >
                        ⚙ Settings
                    </button>

                </div>

            </div>

            {/* Four Widgets */}

            <div className="row">

                {widgetOrder.map((type) => (

                    <div
                        className="col-md-6 col-lg-3 mb-4"
                        key={type}
                    >

                        <ErrorBoundary name={type}>

                            <Widget type={type} />

                        </ErrorBoundary>

                    </div>

                ))}

            </div>

            {/* Lazy Loaded Chart */}

            <div className="mt-4">

                <Suspense
                    fallback={
                        <div className="card p-5 shadow-sm">
                            <h5>Loading Chart...</h5>

                            <div className="placeholder-glow">
                                <span className="placeholder col-12 bg-secondary"></span>
                                <span className="placeholder col-8 bg-secondary mt-3"></span>
                            </div>
                        </div>
                    }
                >

                    <Chart />

                </Suspense>

            </div>

            {/* Settings Modal */}

            {showSettings && (

                <SettingsModal
                    closeModal={() => setShowSettings(false)}
                    widgetOrder={widgetOrder}
                    setWidgetOrder={setWidgetOrder}
                />

            )}

        </div>
    );
}

export default Dashboard;
