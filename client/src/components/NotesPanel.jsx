
import { useState } from "react";

export default function NotesPanel() {
  const [notes, setNotes] = useState([]);

  const addNote = () => {
    const time = new Date().toLocaleTimeString();
    const content = prompt("Enter note:");
    if(content){
      setNotes([...notes, { time, content }]);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Timestamp Notes</h3>
      <button onClick={addNote}>Add Note</button>
      {notes.map((n,i)=>(
        <div key={i}>[{n.time}] {n.content}</div>
      ))}
    </div>
  );
}
