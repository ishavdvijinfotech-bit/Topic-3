import { useState } from "react";
import Modal from "./Modal";

function PortalExample() {

    const [showModal, setShowModal] = useState(false);

    return (
        <div className="container mt-5">

            <h2 className="text-center text-primary">
                React Portal Example
            </h2>

            <div className="text-center mt-4">

                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    Open Modal
                </button>

            </div>

            {showModal && (
                <Modal
                    closeModal={() => setShowModal(false)}
                />
            )}

        </div>
    );
}

export default PortalExample;
