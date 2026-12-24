
import { useState, useRef, useEffect } from "react";

function Stopwatch() {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);

    const timerRef = useRef(null);

    // Start stopwatch
    function startTimer() {
        if (!running) {
            setRunning(true);

            timerRef.current = setInterval(() => {
                setTime((prev) => prev + 10);
            }, 10);
        }
    }

    // Stop stopwatch
    function stopTimer() {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setRunning(false);
    }

    // Reset stopwatch
    function resetTimer() {
        clearInterval(timerRef.current);
        timerRef.current = null;

        setRunning(false);
        setTime(0);
    }

    // Cleanup when component unmounts
    useEffect(() => {
        return () => {
            clearInterval(timerRef.current);
        };
    }, []);

    // Convert milliseconds into minutes, seconds and milliseconds
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return (
        <div className="card shadow p-4 text-center mb-4">

            <h2 className="text-primary mb-4">
                Stopwatch
            </h2>

            <h1 className="display-3 fw-bold">
                {String(minutes).padStart(2, "0")}:
                {String(seconds).padStart(2, "0")}:
                {String(milliseconds).padStart(2, "0")}
            </h1>

            <div className="mt-4">

                <button
                    className="btn btn-success me-2"
                    onClick={startTimer}
                    disabled={running}
                >
                    Start
                </button>

                <button
                    className="btn btn-warning me-2"
                    onClick={stopTimer}
                    disabled={!running}
                >
                    Stop
                </button>

                <button
                    className="btn btn-danger"
                    onClick={resetTimer}
                >
                    Reset
                </button>

            </div>

            <p className="text-muted mt-3 mb-0">
                Status: {running ? "Running" : "Stopped"}
            </p>

        </div>
    );
}

export default Stopwatch;
