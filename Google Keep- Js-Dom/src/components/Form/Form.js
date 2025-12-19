import React, { useState, useEffect, useRef } from "react";
import "./Form.css"
import { uid } from 'uid';

function Form(props) {
  const [isActiveForm, setisActiveForm] = useState(false);
  const formRef = useRef(null);

    const [title, setTitle ] = useState("");
    const [text, setText ] = useState("");

    const titleChangeHandler = (event) => {
      setTitle(event.target.value)
    }
    const textChangeHandler = (event) => {
      setText(event.target.value)
    }

    const submitFormHandler = (event) => {
      event.preventDefault();
      // add data to array

      const note = {
        id: uid(),
        title,
        text,
      }
      props.addNote(note);
      setTitle("");
      setText("");
      setisActiveForm(false);
    };

    const formClickHandler = () => {
      console.log("Form clicked on");
      setisActiveForm(true);
    }

    const closeFormHandler = (event) => {
      event.preventDefault();
      setTitle("");
      setText("");
      setisActiveForm(false);
    }

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (formRef.current && !formRef.current.contains(event.target) && isActiveForm) {
          setTitle("");
          setText("");
          setisActiveForm(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isActiveForm]);

    return (
        <div className="form-main-container">
        {!isActiveForm ? (
        <div className="form-container inactive-form" onClick={formClickHandler}>
        <form>
          <input 
            type="text" 
            className="note-text" 
            placeholder="Take a note..." 
            readOnly 
          />
          <div className="form-actions">
            <div className="tooltip">
              <span className="material-symbols-outlined hover">check_box</span>
              <span className="tooltip-text">New List</span>
            </div>
            <div className="tooltip">
              <span className="material-symbols-outlined hover">brush</span>
              <span className="tooltip-text">New Drawing</span>
            </div>
            <div className="tooltip">
              <span className="material-symbols-outlined hover">image</span>
              <span className="tooltip-text">New Image</span>
            </div>
          </div>
        </form>
      </div>
      ) : (
      <div className="form-container active-form" ref={formRef}>
        <form onSubmit={submitFormHandler} className="form" id="form">
          <input 
            onChange={titleChangeHandler} 
            value={title}
            id="note-title" 
            type="text"
            className="note-title" 
            placeholder="Title" 
            />

          <input 
          onChange={textChangeHandler} 
          value={text}
          id="note-text"  
          className="note-text" 
          type="text" 
          placeholder="Take a note..."
          autoFocus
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
            <button type="button" onClick={closeFormHandler} className="close-btn">close</button>
          </div>
         </form>
      </div>
      )}
      </div>
    );
  }

export default Form;