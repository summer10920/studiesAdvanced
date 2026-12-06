export default function TernaryDemo() {
  const stock = 5;

  return (
    <section>
      <h1 className="text-2xl font-bold">台北城市漫遊</h1>
      <img src="https://picsum.photos/200" alt="台北城市漫遊" />
      {/* {stock > 0 ? <p>有庫存</p> : <p>補貨中</p>} */}
      <p>{stock > 0 ? '有庫存' : '補貨中'}</p>
    </section>
  );
}
