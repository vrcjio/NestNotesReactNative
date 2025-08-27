import React from "react";
import uuid from "react-native-uuid";
import { getLocalData, setLocalData } from "../LocalStorage";

export const ContextNotes = React.createContext();

function NoteProvider({ children }) {
  const [notes, setNotes] = React.useState([]);

  const loadData = async () => {
    const stored = await getLocalData("notes");
    if (stored) setNotes(stored);
  };

  const addNote = (title, description) => {
    setNotes([...notes, { id: uuid.v4(), title, description }]);
  };

  const removeNote = (id) => {
    // const filtered = notes.filter((n) => n.id !== id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
    // setNotes(filtered);
  };

  const editNotes = (id, newTitle, newDescription) => {
    const update = notes.map((n) =>
      n.id === id ? { ...n, title: newTitle, description: newDescription } : n
    );
    setNotes(update);
  };

  const searchNoteById = (id) => {
    const note = notes.find((n) => n.id === id);
    return note;
  };
  React.useEffect(() => {
    const saveData = async () => {
      await setLocalData("notes", notes);
    };
    saveData();
  }, [notes]);
  return (
    <ContextNotes.Provider
      value={{
        notes,
        loadData,
        searchNoteById,
        addNote,
        removeNote,
        editNotes,
      }}
    >
      {children}
    </ContextNotes.Provider>
  );
}

export default NoteProvider;
