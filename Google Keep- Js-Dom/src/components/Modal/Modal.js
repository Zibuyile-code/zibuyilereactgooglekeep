import React from 'react';
import './Modal.css';

function Modal({ isOpen, selectedNote, setSelectedNote, closeModal, updateNote }) {
    if (!isOpen || !selectedNote) {
      return null;
    }

    const handleBackdropClick = () => {
      updateNote(selectedNote);
      closeModal();
    };

    const handleContentClick = (event) => {
      event.stopPropagation();
    };

    const handleClose = (event) => {
      event.preventDefault();
      updateNote(selectedNote);
      closeModal();
    };

    const handleTitleChange = (event) => {
      setSelectedNote({ ...selectedNote, title: event.target.value });
    };

    const handleTextChange = (event) => {
      setSelectedNote({ ...selectedNote, text: event.target.value });
    };

    return (
        <div className={`modal ${isOpen ? 'open-modal' : ''}`} onClick={handleBackdropClick}>
        <div className="modal-content" onClick={handleContentClick}>
          <div className="form-container">
            <form className="form" id="modal-form" onSubmit={handleClose}>
              <input
                type="text"
                className="note-title"
                id="modal-title"
                placeholder="Title"
                value={selectedNote.title}
                onChange={handleTitleChange}
              />
            
              <input
                id="modal-text"
                type="text"
                className="note-text"
                placeholder="Take a note..."
                value={selectedNote.text}
                onChange={handleTextChange}
              />
              
              <div className="form-actions">
                <div className="icons">
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >add_alert</span
                    >
                    <span className="tooltip-text">Remind me</span>
                  </div>
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >person_add</span
                    >
                    <span className="tooltip-text">Collaborator</span>
                  </div>
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >palette</span
                    >
                    <span className="tooltip-text">Change Color</span>
                  </div>
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >image</span
                    >
                    <span className="tooltip-text">Add Image</span>
                  </div>
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >archive</span
                    >
                    <span className="tooltip-text">Archive</span>
                  </div>
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >more_vert</span
                    >
                    <span className="tooltip-text">More</span>
                  </div>
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >undo</span
                    >
                    <span className="tooltip-text">Undo</span>
                  </div>
                  <div className="tooltip">
                    <span className="material-symbols-outlined hover small-icon"
                      >redo</span
                    >
                    <span className="tooltip-text">Redo</span>
                  </div>
                </div>
                <button type="submit" className="close-btn" id="modal-btn">
                  close
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
}

export default Modal;