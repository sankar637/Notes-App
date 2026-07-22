function NoteCard({ note, deleteNote, setEditNote }) {
  return (
    <div className="card">
      <h2>{note.title}</h2>

      <p>{note.content}</p>

      <button onClick={() => setEditNote(note)}>
        Edit
      </button>

      <button onClick={() => deleteNote(note.id)}>
        Delete
      </button>
    </div>
  );
}

export default NoteCard;