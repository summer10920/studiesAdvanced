// 沒有 'use no memo'，React Compiler 開著。StarView 沒有包 memo，只是一般的元件。
import { useState } from 'react';

function StarView({ star }) {
  console.log('星星列渲染');

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="text-2xl text-amber-500">
          {n <= star ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}

export default function MemoComponentCompilerDemo() {
  const [text, setText] = useState('');
  const [star, setStar] = useState(5);

  return (
    <section className="grid max-w-sm gap-3">
      <label className="grid gap-1">
        留言
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="rounded border px-2 py-1"
        />
      </label>
      <p>輸入字數 {text.length}</p>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className="text-2xl text-amber-500"
            onClick={() => setStar(n)}
          >
            {n <= star ? '★' : '☆'}
          </button>
        ))}
      </div>
      <StarView star={star} />
      <p>星等 {star}</p>
    </section>
  );
}
