
import React from "react";
import Items from "./daftar_item";

const List = ({ notes, label, setNotes }) => {
  const renderNotes = () => {
    if (notes.length === 0) {
      return <p className="notes-list__empty-message">Belum ada catatan di arsipkan</p>;
    }
    return notes.map((note) => (
      <Items action={setNotes} key={note.id} {...note} />
    ));
  };

  return (
    <div className="notes-list-container">
      <h2>{label}</h2>
      <div className="notes-list">
        {renderNotes()}
      </div>
    </div>
  );
};

export default List;
