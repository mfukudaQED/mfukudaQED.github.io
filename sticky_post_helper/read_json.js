window.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("notes.json");
    if (!response.ok) throw new Error("JSONファイルの読み込みに失敗したよ〜💦");

    const notesData = await response.json();
    noteCount = notesData.length;

    notesData.forEach(note => {
      createNote(note.id, note.top, note.left, note.color, note.text);
    });

    console.log("💾 JSONを自動で読み込んだよ！");
  } catch (err) {
    console.warn("🔍 初期JSONが見つからないみたい: ", err.message);
  }
});


// 📌 付箋作成
function createNote(id, top, left, color, text) {
  const note = document.createElement("div");
  note.className = "note";
  note.style.top = top + "px";
  note.style.left = left + "px";
  note.style.background = color;
  note.dataset.noteId = id;
  note.contentEditable = true;
  note.innerText = text;

  document.body.appendChild(note);
}


//note.innerHTML = formatCode(text);
