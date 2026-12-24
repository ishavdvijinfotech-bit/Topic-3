function HeavyComponent() {
    return (
        <div className="card shadow p-4">
            <h2 className="text-primary">
                Heavy Component Loaded!
            </h2>

            <p>
                This component was loaded using React.lazy().
            </p>

            <h4>Product Details</h4>

            <ul>
                <li>Laptop - ₹50,000</li>
                <li>Mobile - ₹20,000</li>
                <li>Tablet - ₹30,000</li>
            </ul>
        </div>
    );
}

export default HeavyComponent;
