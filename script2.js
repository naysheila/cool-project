const noteInput = document.getElementById('noteInput');
const saveBtn = document.getElementById('saveBtn');
const notesList = document.getElementById('notesList');

// Memuat catatan dari localStorage dan menampilkannya
function loadNotes() {
  let notes = [];
  try {
    notes = JSON.parse(localStorage.getItem('notes')) || [];
    if (!Array.isArray(notes)) notes = [];
  } catch {
    notes = [];
  }
  const textarea = document.querySelector("textarea");

  textarea.addEventListener("input", function() {
    this.style.height = "auto";       // reset dulu
    this.style.height = this.scrollHeight + "px"; // sesuaikan tinggi
  });

  notesList.innerHTML = ''; // kosongkan tampilan dulu

  notes.forEach((note, index) => {
    const card = document.createElement('div');
    card.className = 'note-card';

    // warna acak buat tiap kolom yg udh di sv
    const colors = ["#f1dbc0ff", "#FDFFB6", "#d6f9cfff", "#d2eef0ff", "#d6e2f6ff", "#ded9faff", "#FFC6FF"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    card.style.backgroundColor = note.color || "#f1dbc0ff";

    const noteText = document.createElement('p');
    noteText.textContent = typeof note == 'string' ? note: note.text;
    card.appendChild(noteText);
    if (note.date) {
    const noteDate = document.createElement('small');
    noteDate.textContent = note.date;
    noteDate.style.color = "#555";
    noteDate.style.fontSize = "12px";
    noteDate.style.alignSelf = "flex-end"; // biar di pojok bawah kanan
    card.appendChild(noteDate);
    }


    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = () => deleteNote(index);

    card.appendChild(deleteBtn);
    notesList.appendChild(card);
  });
}


// Menyimpan catatan baru ke localStorage
function saveNote() {
  const noteText = noteInput.value.trim();
  if (!noteText) {
    alert('Catatan tidak boleh kosong');
    return;
  }

  const notes = JSON.parse(localStorage.getItem('notes')) || [];
  const colors = ["#f1dbc0ff", "#FDFFB6", "#d6f9cfff", "#d2eef0ff", "#ccdffeff", "#bbb2e9ff", "#FFC6FF"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const now = new Date();
  const noteData = {
    text: noteText,
    date: `${now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })} ${now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    })}`,
    color: randomColor
  };

  notes.push(noteData);
  localStorage.setItem('notes', JSON.stringify(notes));


  noteInput.value = '';
  loadNotes();
}

// Menghapus catatan berdasarkan index
function deleteNote(index) {
  const notes = JSON.parse(localStorage.getItem('notes')) || [];
  notes.splice(index, 1);
  localStorage.setItem('notes', JSON.stringify(notes));
  loadNotes();
}

// Event listeners
saveBtn.addEventListener('click', saveNote);
window.addEventListener("DOMContentLoaded", loadNotes);
noteInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter" && event.ctrlKey) {
    event.preventDefault(); // biar gak nambah baris baru
    saveNote();
  }
});

// Inisialisasi tampilan
loadNotes();
