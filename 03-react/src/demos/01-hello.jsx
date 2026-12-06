export default function Hello() {
  // const userName = 'Loki';

  // 回傳是採用 JSX (請當作js物件), 不是標準的 html 語法
  // return (
  //   <section>
  //     <h1 className="text-2xl font-bold"> {userName}~~ 你好</h1>
  //     <label htmlFor="loki">這一段由元件回傳。</label>
  //     <input id="loki" />
  //   </section>
  // );

  return (
    <div>
      <label htmlFor="loki">這一段由 index.html 提供。</label>
      <input id="loki" />
      <h1 style={{ color: 'blue', backgroundColor: 'lightgray' }}>
        hello world
      </h1>
      <ul>
        <li>項目 1</li>
        <li>項目 2</li>
        <li>項目 3</li>
      </ul>
    </div>
  );
}
