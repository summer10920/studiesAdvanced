import { useEffect, useState } from 'react';

/**
 * 刻意示範的錯誤寫法：用 clicked 旗標加 effect 做「按一下就加一」。
 * clicked 按下後一直是 true，effect 沒有依賴陣列，每輪渲染後都會再執行，
 * 裡面又設定 state，於是一路連鎖。這裡加上上限 5，頁面才不會卡住；沒有上限就是無限迴圈。
 */
export default function LoopDemo() {
  const [clicked, setClicked] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (clicked && count < 5) {
      setCount(count + 1);
    }
  });

  return (
    <section>
      <p>按了 {count} 次</p>
      <button
        type="button"
        className="rounded bg-teal-800 px-3 py-1 text-white"
        onClick={() => setClicked(true)}
      >
        按一下
      </button>
    </section>
  );
}
