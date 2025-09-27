import React from "react";
import { IoMdTrash } from "react-icons/io";
import { MdUnarchive, MdArchive } from "react-icons/md";

const NoteItemAction = ({ onDeleteNote, onArchiveNote, id, archived }) => {
  const handleDelete = () => {
    onDeleteNote(id);
  };

  const handleArchiveToggle = () => {
    onArchiveNote(id);
  };

  return (
    <div className="note-item__action">
      <button
        onClick={handleDelete}
        aria-label="Delete note"
        className="note-item__delete-button"
      >
        <IoMdTrash />
      </button>
      <button
        onClick={handleArchiveToggle}
        aria-label={archived ? "Unarchive note" : "Archive note"}
        className="note-item__archive-button"
      >
        {archived ? <MdUnarchive /> : <MdArchive />}
      </button>
    </div>
  );
};

export default NoteItemAction;
