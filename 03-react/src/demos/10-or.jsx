/**
 * OR 特性是 試圖找到T特性回傳,不是就找 || 後者重複此邏輯
 * 7 || 0 || 3
 * 有時候有些人會把 || 後面當作預設值帶入
 *
 * {count || '尚無人數'}
 * */

export default function OrDemo() {
  const place = '';
  const note = undefined;

  return (
    <section>
      <h1 className="text-2xl font-bold">台北城市漫遊</h1>
      <p>地點 {place || '待公布'}</p>
      <p>備註 {note || '尚無備註'}</p>
    </section>
  );
}
