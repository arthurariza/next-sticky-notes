"use client";

import NotesCanvas from "@/features/notes/components/NotesCanvas";
import AddNoteForm from "@/features/notes/components/AddNoteForm";
import { useNotes } from "@/features/notes/hooks/useNotes";

export default function Home() {
  const { notes, createNote } = useNotes();

  return (
    <>
      <AddNoteForm createNote={createNote} />
      <NotesCanvas notes={notes} />
    </>
  );
}
