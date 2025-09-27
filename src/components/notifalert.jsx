
import Swal from "sweetalert2";

const displayNotification = ({ title, text, icon }) => {
  Swal.fire({
    title,
    text,
    icon,
    timer: 3000,
    showConfirmButton: false,
  });
};

const confirmAction = (
  item,
  action,
  type,
  title,
  text,
  icon,
  confirmButtonText
) => {
  Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText,
  }).then((result) => {
    if (result.isConfirmed) {
      if (type === "delete") {
        action((notes) => notes.filter((note) => note.id !== item));
        displayNotification({
          title: "Berhasil Hapus",
          text: "Catatan berhasil di hapus",
          icon: "success",
        });
      } else if (type === "archive" || type === "unarchive") {
        action((notes) =>
          notes.map((note) => 
            note.id === item ? { ...note, archived: !note.archived } : note
          )
        );
        displayNotification({
          title: type === "archive" ? "Archived!" : "Unarchived!",
          text: `The note has been ${type === "archive" ? "archived" : "unarchived"}.`,
          icon: "success",
        });
      }
    }
  });
};

export { displayNotification as handleClick, confirmAction as handleClickConfirm };
