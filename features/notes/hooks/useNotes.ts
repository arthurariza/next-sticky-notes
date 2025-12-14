"use client";

import { useState } from "react";
import { Note } from "../types";

const noteOne: Note = {
  id: "1",
  x: 250,
  y: 100,
  width: 200,
  height: 200,
  content: "First Note",
};

const noteTwo: Note = {
  id: "2",
  x: 500,
  y: 100,
  width: 200,
  height: 200,
  content: "Second Note",
};

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([noteOne, noteTwo]);

  function createNote(content: string) {
    const note: Note = {
      id: Date.now().toString(),
      x: 20,
      y: 100,
      width: 200,
      height: 200,
      content,
    };

    setNotes((n) => [...n, note]);
  }

  function updateNote(id: string, updatedFields: Partial<Note>) {
    setNotes((n) =>
      n.map((note) => (note.id === id ? { ...note, ...updatedFields } : note))
    );
  }

  return { notes, createNote, updateNote };
}
