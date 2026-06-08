function DeleteModal({
  onConfirm,
  onCancel
}) {
  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>
          Delete Product?
        </h2>

        <p>
          This action cannot be
          undone.
        </p>

        <div className="modal-buttons">

          <button
            onClick={onConfirm}
          >
            Yes, Delete
          </button>

          <button
            onClick={onCancel}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteModal;