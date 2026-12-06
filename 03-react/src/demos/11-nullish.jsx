/**
 * ?? 特性是 OR嗎
 * 也就 or 的觀念, 但是只考慮 null, undefined
 * 視為空值需要看??後者進行回傳
 * false ?? 3
 *
 */

export default function NullishDemo() {
  const price = 0;

  return (
    <section>
      <h1 className="text-2xl font-bold">台北城市漫遊</h1>
      <p>邏輯或：{price || '未定'}</p>
      <p>空值合併：{price ?? '未定'}</p>
    </section>
  );
}
