import React from "react";
import Content from "./_konten";
import List from "./daftar_list";

const Body = ({ notesAll, notesArchive, setNotes }) => {
  return (
    <div className="note-app__body">
      <Content setNotes={setNotes} />
      <NoteList 
        title="Daftar Catatan" 
        notes={notesAll} 
        updateNotes={setNotes} 
      />
      <NoteList 
        title="Daftar Arsip Catatan" 
        notes={notesArchive} 
        updateNotes={setNotes} 
      />
    </div>
  );
};

const NoteList = ({ title, notes, updateNotes }) => (
  <List label={title} setNotes={updateNotes} notes={notes} />
);

export default Body;
