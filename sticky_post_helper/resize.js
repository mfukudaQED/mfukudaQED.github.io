<div class="note" style="left:100px; top:100px; width:200px; height:200px;">
  <div class="content" contenteditable="true">ここにテキスト</div>
  <div class="resizer"></div>
</div>

<style>
  .note {
    position: absolute;
    background: var(--note-bg);
    border: 2px solid var(--note-border);
    border-radius: 10px;
    box-shadow: 2px 2px 8px rgba(0,0,0,0.2);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .content {
    flex: 1;
    padding: 10px;
    overflow: auto;
    white-space: pre-wrap;
    cursor: text;
  }
  .resizer {
    width: 16px;
    height: 16px;
    background: #aaa;
    cursor: se-resize;
    align-self: flex-end;
    margin: 4px;
    border-radius: 4px;
  }
</style>

<script>
  const notes = document.querySelectorAll('.note');

  notes.forEach(note => {
    const resizer = note.querySelector('.resizer');
    let originalWidth, originalHeight, originalX, originalY, originalMouseX, originalMouseY;

    resizer.addEventListener('mousedown', e => {
      e.preventDefault();
      originalWidth = parseFloat(getComputedStyle(note, null).getPropertyValue('width').replace('px', ''));
      originalHeight = parseFloat(getComputedStyle(note, null).getPropertyValue('height').replace('px', ''));
      originalMouseX = e.pageX;
      originalMouseY = e.pageY;

      function resize(e) {
        const width = originalWidth + (e.pageX - originalMouseX);
        const height = originalHeight + (e.pageY - originalMouseY);
        if(width > 100) note.style.width = width + 'px';
        if(height > 100) note.style.height = height + 'px';
      }

      function stopResize() {
        window.removeEventListener('mousemove', resize);
        window.removeEventListener('mouseup', stopResize);
      }

      window.addEventListener('mousemove', resize);
      window.addEventListener('mouseup', stopResize);
    });
  });
</script>
