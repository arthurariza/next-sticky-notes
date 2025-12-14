"use client";

import { NotesCanvas } from "@/features/notes/components/NotesCanvas";
import { useNotes } from "@/features/notes/hooks/useNotes";

export default function Home() {
  const { notes } = useNotes();

  return (
    <>
      <NotesCanvas notes={notes} />
    </>
  );
}
