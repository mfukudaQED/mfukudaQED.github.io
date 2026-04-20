import { useState } from "react";
import Draggable from "react-draggable";

const StickyNote = ({ text, x, y }) => {
  return (
    <Draggable defaultPosition={{ x, y }}>
      <div className="w-48 h-48 p-4 bg-yellow-100 shadow-xl rounded-lg cursor-move">
        <textarea
          className="w-full h-full bg-transparent resize-none outline-none"
          defaultValue={text}
        />
      </div>
    </Draggable>
  );
};

export default function HomePage() {
  const [notes, setNotes] = useState([
    { text: "自己紹介", x: 100, y: 100 },
    { text: "研究テーマ", x: 300, y: 150 },
  ]);

  return (
    <div className="w-screen h-screen bg-pink-50 relative overflow-hidden">
      {notes.map((note, index) => (
        <StickyNote key={index} {...note} />
      ))}
    </div>
  );
}
