
function Skeleton() {
    return (
        <div className="card shadow p-4">

            <div
                className="placeholder-glow"
            >
                <span className="placeholder col-6 bg-secondary"></span>

                <span className="placeholder col-12 bg-secondary mt-3"></span>

                <span className="placeholder col-8 bg-secondary mt-2"></span>

                <span className="placeholder col-10 bg-secondary mt-2"></span>
            </div>

            <p className="text-muted mt-3">
                Loading component...
            </p>

        </div>
    );
}

export default Skeleton;
