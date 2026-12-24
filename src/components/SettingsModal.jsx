
import { createPortal } from "react-dom";

function SettingsModal({
    closeModal,
    widgetOrder,
    setWidgetOrder
}) {

    function moveWidget(index, direction) {
        const newOrder = [...widgetOrder];

        const newIndex = index + direction;

        if (newIndex < 0 || newIndex >= newOrder.length) {
            return;
        }

        [newOrder[index], newOrder[newIndex]] =
            [newOrder[newIndex], newOrder[index]];

        setWidgetOrder(newOrder);
    }

    return createPortal(

        <div
            className="modal d-block"
            style={{
                background: "rgba(0,0,0,0.6)"
            }}
            onClick={closeModal}
        >

            <div
                className="modal-dialog modal-dialog-centered"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="modal-content">

                    <div className="modal-header">
                        <h5>Dashboard Settings</h5>

                        <button
                            className="btn-close"
                            onClick={closeModal}
                        />
                    </div>

                    <div className="modal-body">

                        <h6>Arrange Widgets</h6>

                        {widgetOrder.map((widget, index) => (

                            <div
                                key={widget}
                                className="d-flex justify-content-between align-items-center border rounded p-2 mb-2"
                            >

                                <span className="text-capitalize">
                                    {widget}
                                </span>

                                <div>
                                    <button
                                        className="btn btn-sm btn-outline-primary me-2"
                                        disabled={index === 0}
                                        onClick={() =>
                                            moveWidget(index, -1)
                                        }
                                    >
                                        ↑
                                    </button>

                                    <button
                                        className="btn btn-sm btn-outline-primary"
                                        disabled={
                                            index === widgetOrder.length - 1
                                        }
                                        onClick={() =>
                                            moveWidget(index, 1)
                                        }
                                    >
                                        ↓
                                    </button>
                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="modal-footer">
                        <button
                            className="btn btn-secondary"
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

export default SettingsModal;
