import { useEffect, useState } from "react"; // Mengimpor hook useEffect dan useState dari React
import Body from "./components/_body"; // Mengimpor komponen Body dari direktori components
import Header from "./components/heading"; // Mengimpor komponen Header dari direktori components
import Footer from "./components/section_footer"; // Mengimpor komponen Footer dari direktori components
import { getInitialData } from "./utils"; // Mengimpor fungsi getInitialData dari file utils

function App() {
  const [query, setQuery] = useState(""); // Mendefinisikan state query untuk menyimpan input pencarian
  const [searchNotes, setSearchNotes] = useState([]); // Mendefinisikan state searchNotes untuk menyimpan hasil pencarian
  const [notes, setNotes] = useState(getInitialData()); // Mendefinisikan state notes dengan data awal dari getInitialData

  // Filter catatan yang tidak diarsipkan
  const notesAll = (searchNotes || notes).filter((note) => !note.archived); 
  // Filter catatan yang diarsipkan
  const notesArchive = (searchNotes || notes).filter((note) => note.archived); 

  useEffect(() => {
    // Menjalankan fungsi ini setiap kali query atau notes berubah
    setSearchNotes(
      notes.filter((note) =>
        // Filter catatan berdasarkan judul yang sesuai dengan query (case insensitive)
        note.title.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query, notes]); // Efek ini bergantung pada perubahan query dan notes

  return (
    <div className="note-app">
      {/* Memanggil komponen Header dengan props search dan setQuery */}
      <Header search={query} setQuery={setQuery} />
      {/* Memanggil komponen Body dengan props notesAll, notesArchive, dan setNotes */}
      <Body
        notesAll={notesAll}
        notesArchive={notesArchive}
        setNotes={setNotes}
      />
      {/* Memanggil komponen Footer */}
      <Footer />
    </div>
  );
}

export default App; // Mengekspor komponen App sebagai default export
