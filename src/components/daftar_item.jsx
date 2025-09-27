
import React from "react";
import Action from "./_action";
import ShowItems from "./menampilkan_item";
import { handleClickConfirm } from "./notifalert";

const Items = ({ id, title, body, createdAt, archived, action }) => {
  
  const confirmAction = (actionType, item) => {
    const message = actionType === "delete" 
      ? {
          title: "Apakah Anda yakin?",
          text: "Anda tidak akan bisa mengembalikannya!",
          icon: "warning",
          confirmButtonText: "Ya, hapus ini!",
        } 
      : {
          title: "Apakah Anda yakin?",
          text: `Apakah Anda ingin '${actionType}' catatan ini?`,
          icon: "info",
          confirmButtonText: `Ya, ${actionType} ini!`,
        };

    handleClickConfirm(item, action, actionType, message.title, message.text, message.icon, message.confirmButtonText);
  };

  const onDeleteNote = (item) => {
    confirmAction("delete", item);
  };

  const onArchiveNote = (item) => {
    const actionType = archived ? "unarchive" : "archive";
    confirmAction(actionType, item);
  };

  return (
    <div className="note-item">
      <ShowItems
        title={title}
        body={body}
        createdAt={createdAt}
        archived={archived}
        action={action}
      />
      <Action
        onDeleteNote={onDeleteNote}
        onArchiveNote={onArchiveNote}
        id={id}
        archived={archived}
      />
    </div>
  );
};

export default Items;
