import { useState } from 'react';

const initial = [
  { id: 'taipei', title: '台北城市漫遊', price: 10000 },
  { id: 'hualien', title: '花蓮山海三日', price: 20000 },
  { id: 'kyoto', title: '京都紅葉散步', price: 40000 },
];

export default function EditDemo() {
  const [items, setItems] = useState(initial);

  const onEdit = (id) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, price: item.price * 0.8 } : item,
      ),
    );
  };

  return (
    <section>
      <ul className="mt-3 grid gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <span className="mr-3">
              {item.title} {item.price}
            </span>
            <button
              type="button"
              className="rounded bg-teal-800 px-3 py-1 text-white"
              onClick={() => onEdit(item.id)}
            >
              打八折
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
