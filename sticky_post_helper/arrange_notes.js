/* Arrange notes scripts */ 

  let noteCount = 0;

  // 🧷 JSON読込
  document.getElementById("jsonInput").addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const content = e.target.result;
      const notesData = JSON.parse(content);
      noteCount = notesData.length;
      notesData.forEach(note => {
        createNote(note.id, note.top, note.left, note.color, note.text);
      });
    };
    reader.readAsText(file);
  });

  // ✨ 付箋追加（手動）
  function addNote() {
    noteCount++;
    createNote("note" + noteCount, 200, 200, "#ffffaa", "新しい付箋✨");
  }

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

    // 🎯 リサイズ用ハンドル
    const resizer = document.createElement("div");
    resizer.className = "resizer";
    note.appendChild(resizer);

    //  削除ボタン
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑️";
    deleteBtn.title = "Delete Note";
    deleteBtn.style.position = "absolute";
    deleteBtn.style.top = "5px";
    deleteBtn.style.right = "5px";
    deleteBtn.style.background = "transparent";
    deleteBtn.style.border = "none";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.style.fontSize = "16px";
    deleteBtn.style.padding = "0";
    deleteBtn.style.zIndex = "20";

    deleteBtn.addEventListener("click", () => {
      note.remove();
    });
    note.appendChild(deleteBtn);
  
    // 📦 色変更用コンテナ
    const colorControl = document.createElement("div");
    colorControl.style.position = "absolute";
    colorControl.style.bottom = "5px";
    colorControl.style.left = "5px";
    colorControl.style.display = "flex";
    colorControl.style.gap = "4px";
  
    // 🎨 カラーピッカー（自由選択）
    const colorPicker = document.createElement("input");
    colorPicker.type = "color";
    colorPicker.value = rgbToHex(color);
    colorPicker.style.width = "24px";
    colorPicker.style.height = "24px";
    colorPicker.style.border = "none";
    colorPicker.style.cursor = "pointer";
    colorPicker.addEventListener("input", (e) => {
      note.style.background = e.target.value;
    });
  
    colorControl.appendChild(colorPicker);
  
    // 🌸 パステルカラー一覧

    themeColors = getThemeColors();

    themeColors.forEach(pastel => {
      const swatch = document.createElement("div");
      swatch.style.width = "20px";
      swatch.style.height = "20px";
      swatch.style.borderRadius = "50%";
      swatch.style.background = pastel;
      swatch.style.border = "1px solid #ccc";
      swatch.style.cursor = "pointer";
      swatch.addEventListener("click", () => {
        note.style.background = pastel;
        colorPicker.value = pastel; // picker's colorも合わせる
      });
      colorControl.appendChild(swatch);
    });

    note.appendChild(colorControl);

    // 🖋️ フォントセレクト
    const fontSelect = document.createElement("select");
    const fonts = ["Noto Sans JP","sans-serif", "Futura","Times New Roman", "serif", "monospace", "cursive", "fantasy"];
    fonts.forEach(f => {
      const option = document.createElement("option");
      option.value = f;
      option.innerText = f;
      fontSelect.appendChild(option);
    });
    fontSelect.style.position = "absolute";
    fontSelect.style.bottom = "5px";
    fontSelect.style.right = "20px";
    fontSelect.style.fontSize = "12px";
    fontSelect.style.borderRadius = "5px";
    fontSelect.style.padding = "2px 0px";
    fontSelect.style.backgroundColor = "#fff4f7";
    fontSelect.style.zIndex = "10";
    fontSelect.style.opacity = "0.8";
    fontSelect.style.maxWidth = "18px";

    fontSelect.addEventListener("change", (e) => {
      note.style.fontFamily = e.target.value;
    });

    note.appendChild(fontSelect);
  
    const fontSizeSelect = document.createElement("select");
    const fontSizes = ["10px", "12px", "14px", "16px", "18px", "20px", "24px"];

    fontSizes.forEach(size => {
      const option = document.createElement("option");
      option.value = size;
      option.innerText = size;
      fontSizeSelect.appendChild(option);
    });

    fontSizeSelect.style.position = "absolute";
    fontSizeSelect.style.bottom = "5px";
    fontSizeSelect.style.right = "40px"; // フォント名セレクトと被らないようにちょっと左にずらす
    fontSizeSelect.style.fontSize = "12px";
    fontSizeSelect.style.borderRadius = "5px";
    fontSizeSelect.style.padding = "2px 0px";
    fontSizeSelect.style.zIndex = "10";
    fontSizeSelect.style.maxWidth = "18px";
    fontSizeSelect.style.opacity = "0.8";
    fontSizeSelect.style.backgroundColor = "#fff4f7";

    // イベントリスナーでサイズ変更
    fontSizeSelect.addEventListener("change", (e) => {
      note.style.fontSize = e.target.value;
    });

    // note に追加
    note.appendChild(fontSizeSelect);



/*
    // 📎 Image Insert Button
    const imageInput = document.createElement("input");
    imageInput.type = "file";
    imageInput.accept = "image/*";
    imageInput.style.display = "none";
    
    const imageButton = document.createElement("button");
    imageButton.innerText = "📷";
    imageButton.style.position = "absolute";
    imageButton.style.top = "5px";
    imageButton.style.right = "35px";
    imageButton.style.borderRadius = "10px";
    imageButton.style.padding = "4px 8px";
    imageButton.style.fontSize = "12px";
    imageButton.style.cursor = "pointer";
    
    imageButton.addEventListener("click", () => {
      imageInput.click();
    });
    
    imageInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
    
      const reader = new FileReader();
      reader.onload = function (event) {
        const img = document.createElement("img");
        img.src = event.target.result;
        img.style.maxWidth = "100%";
        img.style.maxHeight = "100%";
        img.style.marginTop = "10px";
        note.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
    
    note.appendChild(imageButton);
    note.appendChild(imageInput);
    
    imageInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
    
      const reader = new FileReader();
      reader.onload = function (event) {
        const imgContainer = document.createElement("div");
        imgContainer.style.position = "relative";
        imgContainer.style.marginTop = "10px";
    
        const img = document.createElement("img");
        img.src = event.target.result;
        img.style.maxWidth = "100%";
        img.style.maxHeight = "150px";
        img.style.borderRadius = "6px";
        img.style.display = "block";
    
        // 🔍 サイズスライダー
        const sizeSlider = document.createElement("input");
        sizeSlider.type = "range";
        sizeSlider.min = 50;
        sizeSlider.max = 300;
        sizeSlider.value = 150;
        sizeSlider.style.width = "100%";
        sizeSlider.title = "画像サイズ変更";
    
        sizeSlider.addEventListener("input", () => {
          img.style.maxHeight = sizeSlider.value + "px";
        });
    
        // ❌ 削除ボタン
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "🗑️";
        deleteBtn.style.position = "absolute";
        deleteBtn.style.top = "0";
        deleteBtn.style.right = "0";
        deleteBtn.style.background = "rgba(255, 100, 100, 0.9)";
        deleteBtn.style.color = "white";
        deleteBtn.style.border = "none";
        deleteBtn.style.borderRadius = "10px";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.padding = "2px 6px";
        deleteBtn.style.fontSize = "12px";
    
        deleteBtn.addEventListener("click", () => {
          note.removeChild(imgContainer);
        });
    
        imgContainer.appendChild(img);
        imgContainer.appendChild(deleteBtn);
        imgContainer.appendChild(sizeSlider);
        note.appendChild(imgContainer);
      };
      reader.readAsDataURL(file);
    });
*/


  
    document.body.appendChild(note);
    enableDrag(note);
    enableResize(note);
  }

    
  function getThemeColors() {
    const pastelColors = ["#ffd1dc", "#fff4b1", "#c1f7d5", "#c1e0ff", "#e3c9ff"];
    const darkModeColors = ["#b36b7d", "#bbaa5f", "#5fa382", "#5a84b3", "#9470b3"];
    const isDark = document.documentElement.classList.contains("dark");
    return isDark ? darkModeColors : pastelColors;
  }

  function rgbToHex(rgb) {
    // Handle either rgb or hex input
    if (rgb.startsWith("#")) return rgb;
    const result = rgb.match(/\d+/g).map(x => parseInt(x).toString(16).padStart(2, "0"));
    return "#" + result.join("");
  }

  // 🎣 ドラッグ可能に
  function enableDrag(el) {
    let offsetX = 0, offsetY = 0, isDragging = false;

    el.addEventListener("mousedown", (e) => {
      isDragging = true;
      offsetX = e.clientX - el.offsetLeft;
      offsetY = e.clientY - el.offsetTop;
      el.style.zIndex = 1000;
    });

    document.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      el.style.left = e.clientX - offsetX + "px";
      el.style.top = e.clientY - offsetY + "px";
    });

    document.addEventListener("mouseup", () => {
      isDragging = false;
      el.style.zIndex = 1;
    });
  }



  function enableResize(note) {
    const resizer = note.querySelector(".resizer");
    let startX, startY, startWidth, startHeight;

    resizer.addEventListener("mousedown", function (e) {
      e.preventDefault();
      e.stopPropagation();
      startX = e.clientX;
      startY = e.clientY;
      startWidth = parseInt(document.defaultView.getComputedStyle(note).width, 10);
      startHeight = parseInt(document.defaultView.getComputedStyle(note).height, 10);

      function doResize(e) {
        const newWidth = Math.max(100, startWidth + e.clientX - startX);
        const newHeight = Math.max(100, startHeight + e.clientY - startY);
        note.style.width = newWidth + "px";
        note.style.height = newHeight + "px";
      }

      function stopResize() {
        window.removeEventListener("mousemove", doResize);
        window.removeEventListener("mouseup", stopResize);
      }

      window.addEventListener("mousemove", doResize);
      window.addEventListener("mouseup", stopResize);
    });
  }

  // 🔁 テキスト内のバッククォートで囲まれた部分を <code> に変換
  function formatCode(text) {
    return text.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  // 📌 付箋作成時などに使う（innerHTMLで表示）
  note.innerHTML = formatCode(text);


  // 📤 CSSの保存
  function saveNotesSplit() {
    const notes = document.querySelectorAll(".note");
    const styleData = [];
    const textData = [];

    notes.forEach(note => {
      const id = note.dataset.noteId;
      styleData.push(`
        #${id} {
          position: absolute;
          top: ${parseInt(note.style.top, 10)}px;
          left: ${parseInt(note.style.left, 10)}px;
          background-color: ${note.style.background};
        }
      `.trim());

      textData.push({
        id,
        text: note.innerText
      });
    });

    const cssBlob = new Blob([styleData.join("\n\n")], { type: "text/css;charset=utf-8" });
    const cssUrl = URL.createObjectURL(cssBlob);
    const cssLink = document.createElement("a");
    cssLink.href = cssUrl;
    cssLink.download = "notes.css";
    document.body.appendChild(cssLink);
    cssLink.click();
    document.body.removeChild(cssLink);
    URL.revokeObjectURL(cssUrl);

    // 📝 テキストJSON保存
    const textBlob = new Blob([JSON.stringify(textData, null, 2)], { type: "application/json;charset=utf-8" });
    const textUrl = URL.createObjectURL(textBlob);
    const textLink = document.createElement("a");
    textLink.href = textUrl;
    textLink.download = "notes-text.json";
    document.body.appendChild(textLink);
    textLink.click();
    document.body.removeChild(textLink);
    URL.revokeObjectURL(textUrl);
  }





  // 📤 JSON保存
  function saveNotes() {
    const notes = document.querySelectorAll(".note");
    const data = [];
    notes.forEach(note => {
      data.push({
        id: note.dataset.noteId,
        top: parseInt(note.style.top, 10),
        left: parseInt(note.style.left, 10),
        color: note.style.background,
        text: note.innerText
      });
    });

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "notes-output.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

