
import { useEffect, useState } from "react";

function NoCleanup() {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("useEffect called!");
        function handleClick() {
            console.log("Button clicked!");
        }
        window.addEventListener("click", handleClick);
    });

    return (
        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="text-primary">
                    useEffect Without Cleanup
                </h2>

                <h4>Count: {count}</h4>

                <button
                    className="btn btn-success"
                    onClick={() => setCount(count + 1)}
                >
                    Increase Count
                </button>

                <p className="mt-3">
                    Click the page and check the browser console.
                </p>

            </div>

        </div>
    );
}

export default NoCleanup;
