"use client";

import { useState } from "react";
import { Note } from "../types";

const noteOne: Note = {
  id: "1",
  x: 50,
  y: 50,
  width: 200,
  height: 200,
  content: "First Note",
};

const noteTwo: Note = {
  id: "2",
  x: 300,
  y: 100,
  width: 200,
  height: 200,
  content: "Second Note",
};

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([noteOne, noteTwo]);

  function createNote(note: Note) {
    setNotes((n) => [...n, note]);
  }

  return { notes, createNote };
}
