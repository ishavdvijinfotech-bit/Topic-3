
function Chart() {

    const sales = [40, 70, 50, 90, 60, 100, 80];

    return (
        <div className="card shadow-sm p-4">

            <h4 className="mb-4">
                Weekly Sales Chart
            </h4>

            <div className="d-flex align-items-end justify-content-around"
                style={{ height: "180px" }}
            >

                {sales.map((value, index) => (

                    <div
                        key={index}
                        className="bg-primary rounded-top"
                        style={{
                            width: "9%",
                            height: `${value}%`
                        }}
                        title={`${value}%`}
                    />

                ))}

            </div>

            <div className="d-flex justify-content-around mt-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    day => (
                        <small key={day}>{day}</small>
                    )
                )}
            </div>

        </div>
    );
}

export default Chart;
