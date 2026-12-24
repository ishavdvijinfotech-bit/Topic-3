import { createPortal } from "react-dom";

function Modal({ closeModal }) {

    return createPortal(
        <div
            className="modal d-block"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        >
            <div className="modal-dialog modal-dialog-centered">

                <div className="modal-content">

                    <div className="modal-header">
                        <h5 className="modal-title">
                            React Portal Modal
                        </h5>

                        <button
                            className="btn-close"
                            onClick={closeModal}
                        ></button>
                    </div>

                    <div className="modal-body">
                        <h4>Hello React!</h4>
                        <p>
                            This modal is rendered inside document.body.
                        </p>
                    </div>

                    <div className="modal-footer">
                        <button
                            className="btn btn-danger"
                            onClick={closeModal}
                        >
                            Close
                        </button>
                    </div>

                </div>

            </div>
        </div>,

        document.body
    );
}

export default Modal;
