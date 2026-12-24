
function ClickError() {

    function handleClick() {
        throw new Error("Error inside click handler!");
    }

    return (
        <div className="card p-4 shadow mt-4">
            <h4>Click Error Example</h4>

            <button
                className="btn btn-danger"
                onClick={handleClick}
            >
                Throw Error
            </button>
        </div>
    );
}

export default ClickError;
