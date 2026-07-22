import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [editNote, setEditNote] = useState(null);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
  console.log(notes);
}, [notes]);

  // Add or Update Note
  const addNote = (title, content) => {
    if (editNote) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === editNote.id
            ? { ...note, title, content }
            : note
        )
      );

      setEditNote(null);
    } else {
      const newNote = {
        id: Date.now(),
        title,
        content,
      };

      setNotes((prevNotes) => [newNote, ...prevNotes]);
    }
  };

  // Delete Note
  const deleteNote = (id) => {
    setNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== id)
    );
  };

  // Search Notes
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <Header />
      <SearchBar
        search={search}
        setSearch={setSearch}
      />
      <NoteForm
        addNote={addNote}
        editNote={editNote}
      />
      <NoteList
        notes={filteredNotes}
        deleteNote={deleteNote}
        setEditNote={setEditNote}
      />
    </div>
  );
}

export default App;