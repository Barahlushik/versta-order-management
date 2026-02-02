export default function OrderModal({ open, onClose, children }) {
    if (!open) return null;

    return (
        <div className="modal-overlay">
            <div
                className="modal"
                onClick={e => e.stopPropagation()}
            >
                <button
                    type="button"
                    className="modal-close"
                    onClick={onClose}
                >
                    ✕
                </button>

                {children}
            </div>
        </div>
    );
}
