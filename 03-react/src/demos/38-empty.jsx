import { useState } from 'react';

function ToursList({ filter }) {
  const limitNum = Number(filter);

  const tours = [
    { id: 'taipei', title: '台北城市漫遊', price: 12800 },
    { id: 'hualien', title: '花蓮山海三日', price: 15900 },
    { id: 'kyoto', title: '京都紅葉散步', price: 42800 },
  ];

  const visible = tours.filter((item) => item.price < limitNum);

  if (visible.length === 0) {
    return <p>Sorry, 沒有沒有符合 ${limitNum} 以下的行程。</p>;
  }

  return (
    <ul className="grid gap-2">
      {visible.map((item) => (
        <li key={item.id}>
          {item.title} {item.price}
        </li>
      ))}
    </ul>
  );
}

export default function EmptyDemo() {
  const [price, setPrice] = useState('100000');

  return (
    <>
      <input
        type="number"
        value={price}
        min="0"
        step="1000"
        onChange={(event) => setPrice(event.target.value)}
        className="rounded border px-2 py-1"
      />
      <ToursList filter={price} />
    </>
  );
}
