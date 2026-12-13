import { useEffect, useState } from 'react';

export default function DepsDemo() {
  const [keyword, setKeyword] = useState('台北城市漫遊');
  const [filter, setFilter] = useState(1200);

  /* 如果你需邀依賴 state 的 useEffect, 通常是查資料用的 API
   * 將指定的 keyword 送到 API 取得畫面內容再由 JSX 更新處理
   */
  useEffect(() => {
    console.log('查詢', keyword, filter);
    return () => {
      console.log('清除', keyword, filter);
    };
    // }, [keyword, filter]);
  });

  return (
    <section>
      <p>
        查詢字 {keyword} - ${filter}
      </p>
      <button
        type="button"
        className="rounded bg-teal-800 px-3 py-1 text-white mr-2"
        onClick={() => setKeyword('花蓮山海三日')}
      >
        改查花蓮山海三日
      </button>
      <button
        type="button"
        className="rounded bg-teal-800 px-3 py-1 text-white"
        onClick={() => setFilter(200)}
      >
        改價格
      </button>
    </section>
  );
}
