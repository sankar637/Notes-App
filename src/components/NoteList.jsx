import NoteCard from "./NoteCard";

function NoteList({ notes, deleteNote, setEditNote }) {
  return (
    <>
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          setEditNote={setEditNote}
        />
      ))}
    </>
  );
}

export default NoteList;