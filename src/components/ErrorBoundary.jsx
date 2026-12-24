
import React from "react";

class ErrorBoundary extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        };
    }

    componentDidCatch(error, info) {
        console.log("Error:", error);
        console.log("Error Info:", info);
    }

    render() {

        if (this.state.hasError) {
            return (
                <div className="alert alert-danger">
                    <h4>Something went wrong!</h4>
                    <p>{this.props.name} failed to load.</p>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
