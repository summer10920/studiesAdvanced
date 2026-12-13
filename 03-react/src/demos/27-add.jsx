import { useState } from 'react';

export default function AddDemo() {
  const [notes, setNotes] = useState(['台北城市漫遊', '花蓮山海三日']);

  /*
   * 因為 notes 是陣列，必須要整個內容換掉才會被 React 知道做重新調整畫面選染，
   * 再新增情境下，為了保留原本的陣列值，用展開運算子 '...curNotes' 來取得原內容，然後再加新內容。
   */
  const onAdd = () => {
    setNotes((curNotes) => [...curNotes, '備忘A' + (curNotes.length + 1)]);
  };

  return (
    <section>
      <button
        type="button"
        className="rounded bg-teal-800 px-3 py-1 text-white"
        onClick={onAdd}
      >
        加一則
      </button>
      <ul className="mt-3 list-disc pl-5">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
