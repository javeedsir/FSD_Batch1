import { FaExclamationTriangle } from "react-icons/fa";
import "./ConfirmDeleteModal.css";

function ConfirmDeleteModal({

    show,

    title,

    message,

    onConfirm,

    onCancel

}) {

    if (!show) return null;

    return (

        <div className="confirm-overlay">

            <div className="confirm-modal">

                <div className="confirm-icon">

                    <FaExclamationTriangle />

                </div>

                <h3>{title}</h3>

                <p>{message}</p>

                <small>
                    This action cannot be undone.
                </small>

                <div className="confirm-actions">

                    <button
                        className="btn btn-light"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn btn-danger"
                        onClick={onConfirm}
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ConfirmDeleteModal;