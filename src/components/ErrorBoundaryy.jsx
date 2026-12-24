
import React from "react";

class ErrorBoundaryy extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.log("Widget Error:", error);
        console.log("Error Details:", info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="card p-4 h-100 border-danger">
                    <h5 className="text-danger">
                        Widget Failed!
                    </h5>

                    <p className="mb-0">
                        {this.props.name} could not load.
                    </p>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundaryy;
