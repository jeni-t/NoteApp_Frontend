import { useState, useEffect } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'

function App() {
  const [selectedColor, setSelectedColor] = useState("#FFBD59"); // default
  const [notes, setNotes] = useState([]); // IMPORTANT

   useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) setNotes(savedNotes);
  }, []);

  // Save notes whenever notes change
  useEffect(() => {
     if (notes.length > 0) {
    localStorage.setItem("notes", JSON.stringify(notes));
     }
  }, [notes]);

  const createNote = () => {
    const newNote = {
      id: Date.now(),
      color: selectedColor,
      text: ""
    };

   setNotes(prev => [...prev, newNote]);

  }

  const updateNote = (id, value) => {
    setNotes(prev =>
      prev.map(n => (n.id === id ? { ...n, text: value } : n))
    );
  };

  const deleteNote = (id) => {
  setNotes(prev => prev.filter(n => n.id !== id));
};

  return (
    <>
      <div className="flex">
        <Sidebar onAddNote={createNote} onColorSelect={setSelectedColor} />

        <div className="p-10">
          <h1 className="text-3xl font-bold">Notes</h1>
          <div className="flex gap-4 mt-6 flex-wrap">
           {notes.map(note => (
  <div
    key={note.id}
   // type="text"
    //value={note.text}
    //className="relative w-48 h-48 rounded-xl shadow p-4 text-sm"
    
    //onChange={(e) => updateNote(note.id, e.target.value)}
  >
<div className="right-2 flex gap-2">
<button
      onClick={() => deleteNote(note.id)}
      className="text-black/70 hover:text-red-600 text-lg"
    >
      🗑
    </button>
  </div>
   <textarea
    value={note.text}
    onChange={(e) => updateNote(note.id, e.target.value)}
    className="relative w-48 h-48 shadow p-4 text-sm"
    style={{ backgroundColor: note.color }}
  />
  </div>
))}

          </div>
        </div>
      </div>
    </>
  )
}

export default App
