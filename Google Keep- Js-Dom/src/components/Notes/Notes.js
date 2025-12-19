import './Notes.css'
import Note from './Note';

 export default function Notes(props) {
  console.log("props", props.notes[0]);


  return  (
    <div className="notes">
      {
        props.notes.map(note => <Note key={note.id} id={note.id} title={note.title} text={note.text} deleteNote={props.deleteNote} openModal={props.openModal}/>)
      }
    </div>
 )       
}

 