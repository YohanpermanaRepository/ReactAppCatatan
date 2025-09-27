import React, { useState } from "react";
import Input from "./Input";
import { handleClick } from "./notifalert";

const Content = ({ setNotes }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validate that both title and body are provided
    if (!title || !body) {
      handleClick({
        title: "Error",
        text: "Both Title and Note Content are required!",
        icon: "error",
      });
      return;
    }

    const id = new Date().toISOString();
    const note = { id, title, body, archived: false, createdAt: id };

    // Add the new note to the existing notes
    setNotes((prevNotes) => [...prevNotes, note]);

    // Clear the input fields
    setTitle("");
    setBody("");

    // Notify the user of successful creation
    handleClick({
      title: "Catatan Berhasil di buat",
      text: `Catatan "${title}" Sukses ditambahkan.`,
      icon: "success",
    });
  };

  return (
    <div className="note-input">
      <h2>Tambahkan Catatan </h2>
      <form onSubmit={handleSubmit}>
        <p className="note-input__title__char-limit">
          Maksimal Karakter: {100 - title.length}
        </p>
        <Input
          value={title}
          onChange={setTitle}
          name="title"
          type="text"
          placeholder="Masukkan judul catatan"
        />
        <Input
          value={body}
          onChange={setBody}
          name="body"
          type="textarea"
          placeholder="Tulis catatan disini"
        />
        <button type="submit" className="create-btn">
          Buat
        </button>
      </form>
    </div>
  );
};

export default Content;
