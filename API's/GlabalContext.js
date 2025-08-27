import React from "react";
import NoteProvider, { ContextNotes } from "./NotesData.js/NoteProvider";

export const useGlobalContext = () => ({
  data: React.useContext(ContextNotes),
});
function GlabalContext({ children }) {
  return <NoteProvider>{children}</NoteProvider>;
}

export default GlabalContext;
