
function Widget({ type }) {

    if (type === "broken") {
        throw new Error("Broken widget error!");
    }

    const widgets = {
        revenue: {
            title: "Total Revenue",
            value: "₹45,000",
            color: "primary",
            icon: "💰"
        },

        users: {
            title: "Total Users",
            value: "1,250",
            color: "success",
            icon: "👥"
        },

        orders: {
            title: "Total Orders",
            value: "320",
            color: "warning",
            icon: "🛒"
        },

        activity: {
            title: "Activity",
            value: "85%",
            color: "info",
            icon: "📊"
        }
    };

    const data = widgets[type];

    return (
        <div className="card shadow-sm p-4 h-100">
            <h5>{data.icon} {data.title}</h5>

            <h2 className={`text-${data.color} mt-3`}>
                {data.value}
            </h2>

            <p className="text-muted mb-0">
                Dashboard Statistics
            </p>
        </div>
    );
}

export default Widget;
