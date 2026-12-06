import { useState } from 'react';

function Choice({ title, onDo }) {
  return (
    <button
      type="button"
      className="rounded bg-stone-100 px-3 py-1"
      onClick={() => onDo(title)}
    >
      {title}
    </button>
  );
}

export default function CallbackDemo() {
  const [picked, setPicked] = useState('尚未選');

  return (
    <section>
      <p>
        選到 <span className="font-bold text-red-400">{picked}</span>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          className="rounded bg-stone-100 px-3 py-1"
          onClick={() => setPicked('OK選')}
        >
          重置
        </button>
        <Choice title="台北城市漫遊" onDo={setPicked} />
        <Choice title="花蓮山海三日" onDo={setPicked} />
      </div>
    </section>
  );
}
