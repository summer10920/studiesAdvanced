import { useEffect, useState } from 'react';

export default function EffectMount() {
  const [count, setCount] = useState(0);

  console.log('run component');

  /*
   * useEffect(setup, deps)
   * deps 如果是空陣列，代表JSX渲染完成後只跑一次，如果下次元件reRender 不再執行
   * setup 的 fn 本身有提 callback (非必要), 會是在本元件銷毀時動作,
   */

  useEffect(() => {
    console.log('效果執行');
    const replyA = setInterval(() => {
      console.log('A~~');
    }, 1000);
    return () => {
      console.log('銷毀時機，可以做一些像是 clearInterval 之類的動作');
      clearInterval(replyA);
    };
  }, []);

  return (
    <section>
      <p>計數 {count}。效果只在第一次畫完後執行，請看 Console。</p>
      <button
        type="button"
        className="mt-3 rounded bg-teal-800 px-3 py-1 text-white"
        onClick={() => setCount((value) => value + 1)}
      >
        加一
      </button>
    </section>
  );
}
