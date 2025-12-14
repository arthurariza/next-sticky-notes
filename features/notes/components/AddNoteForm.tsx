import { useState } from "react";

type AddNoteFormProps = {
  createNote: (content: string) => void;
};

export default function AddNoteForm({ createNote }: AddNoteFormProps) {
  const [noteContent, setNoteContent] = useState("");

  function handleAddNote() {
    if (noteContent.trim() === "") return;

    createNote(noteContent);
    setNoteContent("");
  }

  return (
    <div className="absolute top-4 left-4 z-10 flex gap-2">
      <input
        type="text"
        value={noteContent}
        onChange={(e) => setNoteContent(e.target.value)}
        placeholder="What's on your mind?"
        className="px-4 py-2 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
      />
      <button
        onClick={handleAddNote}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-600 active:scale-95 transition-all font-medium cursor-pointer"
      >
        Add Note
      </button>
    </div>
  );
}
