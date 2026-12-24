import React, { Component } from "react";

class ClassTimer extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 0
        };
    }

    componentDidMount() {
        console.log("Component Mounted");
        this.timer = setInterval(() => {
            this.setState({
                count: this.state.count + 1
            });
        }, 1000);
    }

    componentDidUpdate() {
        console.log("Component Updated:", this.state.count);
    }

    componentWillUnmount() {
        console.log("Component Unmounted");

        clearInterval(this.timer);
    }

    render() {
        return (
            <div className="card p-4 shadow mt-3">
                <h2>Class Component Timer</h2>
                <h1>{this.state.count}</h1>
                <button
                    className="btn btn-primary"
                    onClick={() =>
                        this.setState({
                            count: this.state.count + 1
                        })
                    }
                >
                    Increase
                </button>
            </div>
        );
    }
}

export default ClassTimer;
