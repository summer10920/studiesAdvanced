import { useState } from 'react';

/** 正確寫法：「按一下就加一」是使用者的動作，直接寫在事件處理函式裡，不需要 effect。 */
export default function LoopFixedDemo() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <p>按了 {count} 次</p>
      <button
        type="button"
        className="rounded bg-teal-800 px-3 py-1 text-white"
        onClick={() => setCount(count + 1)}
      >
        按一下
      </button>
    </section>
  );
}
