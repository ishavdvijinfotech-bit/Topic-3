import { useRef, useState } from "react";

function FormValidation() {
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const passwordRef = useRef(null);

    const [errors, setErrors] = useState({});

    function handleSubmit(e) {
        e.preventDefault();

        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        let newErrors = {};

        if (name.trim() === "") {
            newErrors.name = "Name is required";
        }

        if (!email.includes("@")) {
            newErrors.email = "Enter a valid email";
        }

        if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        if (newErrors.name) {
            nameRef.current.focus();
        } else if (newErrors.email) {
            emailRef.current.focus();
        } else if (newErrors.password) {
            passwordRef.current.focus();
        } else {
            alert("Form submitted successfully!");
            e.target.reset();
        }
    }

    return (
        <div className="container mt-5">
            <div className="card p-4 shadow">
                <h2 className="text-center text-primary">
                    Form Validation
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Name</label>
                        <input
                            ref={nameRef}
                            type="text"
                            className="form-control"
                            placeholder="Enter name"
                        />
                        <small className="text-danger">
                            {errors.name}
                        </small>
                    </div>

                    <div className="mb-3">
                        <label>Email</label>
                        <input
                            ref={emailRef}
                            type="text"
                            className="form-control"
                            placeholder="Enter email"
                        />
                        <small className="text-danger">
                            {errors.email}
                        </small>
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            ref={passwordRef}
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                        />
                        <small className="text-danger">
                            {errors.password}
                        </small>
                    </div>

                    <button className="btn btn-success w-100">
                        Submit
                    </button>

                </form>
            </div>
        </div>
    );
}

export default FormValidation;
