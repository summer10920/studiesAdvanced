import { useEffect, useState } from 'react';

export default function LoadDemo() {
  const [status, setStatus] = useState('loading');
  const [items, setItems] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch('/data/items.json');
        // const response = await fetch('https://gemini.google.com/api');
        // console.log(response);
        if (!response.ok) throw new Error(String(response.status));
        setItems(await response.json()); // 解不出 json
        setStatus('ready');
      } catch {
        console.log('try has some error');
        setItems([]);
        setStatus('error');
      }
    };
    load();
  }, []);

  if (status === 'loading') return <p>載入中</p>;
  if (status === 'error') return <p>讀取失敗</p>;
  if (items.length === 0) return <p>沒有資料</p>;

  return (
    <>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li key={item.id}>
            {item.title} {item.price}
          </li>
        ))}
      </ul>
      <img src="/loki/funny.webp" alt="好笑的圖" width={300} />
    </>
  );
}
