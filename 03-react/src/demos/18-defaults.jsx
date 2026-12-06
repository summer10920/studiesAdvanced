function Product({ title, price, unit = '天' }) {
  return (
    <article className="rounded border border-stone-200 bg-white p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p>
        NT$<strong>{price}</strong> / {unit}
      </p>
    </article>
  );
}

export default function DefaultsDemo() {
  // return <Product title="台北城市漫遊" price={12800} />;
  return <Product title="台北城市漫遊" price={12800} />;
}

// function loki(name = '洛奇') {
//   console.log('hello ', name);
// }

// loki();
