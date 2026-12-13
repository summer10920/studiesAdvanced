import { useState } from 'react';

const initial = [
  { id: 'taipei', title: '台北城市漫遊' },
  { id: 'hualien', title: '花蓮山海三日' },
  { id: 'kyoto', title: '京都紅葉散步' },
];

export default function RemoveDemo() {
  const [items, setItems] = useState(initial);

  // 透過 filter() 來篩選出不符合條件的陣列元素，並回傳新的陣列，這樣就可以達到刪除的效果。
  const onRemove = (id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item.id} className="flex gap-2">
          <span>{item.title}</span>
          <button
            type="button"
            className="rounded bg-stone-200 px-2"
            onClick={() => onRemove(item.id)}
          >
            刪除
          </button>
        </li>
      ))}
    </ul>
  );
}
