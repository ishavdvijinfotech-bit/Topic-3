import { useState, useEffect } from "react";

function FunctionTimer() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Component Mounted");

        const timer = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);

        return () => {
            console.log("Component Unmounted");
            clearInterval(timer);
        };

    }, []);

    useEffect(() => {
        console.log("Component Updated:", count);
    }, [count]);

    return (
        <div className="card p-4 shadow mt-3">
            <h2>Functional Component Timer</h2>

            <h1>{count}</h1>

            <button
                className="btn btn-primary"
                onClick={() => setCount((prev) => prev + 1)}
            >
                Increase
            </button>
        </div>
    );
}

export default FunctionTimer;
