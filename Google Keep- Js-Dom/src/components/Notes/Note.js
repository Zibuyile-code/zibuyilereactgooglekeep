import React from 'react';

export default function Note({ id, title, text, deleteNote, openModal }) {
  const noteClickHandler = () => {
    openModal({ id, title, text });
  };

  const deleteClickHandler = (event) => {
    event.stopPropagation();
    deleteNote(id);
  };

  const archiveClickHandler = (event) => {
    event.stopPropagation();
    deleteNote(id);
  };

  return (
    <div className="note" onClick={noteClickHandler}>
      <span className="material-symbols-outlined check-circle">
        check_circle
      </span>
      <div className="title">{title}</div>
      <div className="text">{text}</div>
      <div className="note-footer">
        <div className="tooltip">
          <span className="material-symbols-outlined hover small-icon">
            add_alert
          </span>
          <span className="tooltip-text">Remind me</span>
        </div>
        <div className="tooltip">
          <span className="material-symbols-outlined hover small-icon">
            person_add
          </span>
          <span className="tooltip-text">Collaborator</span>
        </div>
        <div className="tooltip">
          <span className="material-symbols-outlined hover small-icon">
            palette
          </span>
          <span className="tooltip-text">Change Color</span>
        </div>
        <div className="tooltip">
          <span className="material-symbols-outlined hover small-icon">
            image
          </span>
          <span className="tooltip-text">Add Image</span>
        </div>
        <div className="tooltip archive">
          <span 
            className="material-symbols-outlined hover small-icon"
            onClick={archiveClickHandler}
          >
            archive
          </span>
          <span className="tooltip-text">Archive</span>
        </div>
        <div className="tooltip">
          <span 
            className="material-symbols-outlined hover small-icon"
            onClick={deleteClickHandler}
          >
            delete
          </span>
          <span className="tooltip-text">Delete</span>
        </div>
        <div className="tooltip">
          <span className="material-symbols-outlined hover small-icon">
            more_vert
          </span>
          <span className="tooltip-text">More</span>
        </div>
      </div>
    </div>  
  );
}