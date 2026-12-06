export default function StyleDemo() {
  // const panel = {
  //   backgroundColor: '#ffffff',
  //   padding: '12px',
  // };
  const isDisabled = false;

  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: '12px',
      }}
      className="rounded-full border border-sky-500"
    >
      <label htmlFor="item-name">名稱</label>
      <input
        id="item-name"
        readOnly
        disabled={isDisabled}
        value="台北城市漫遊"
        className="ml-2 rounded border px-2 disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400 disable:cursor-not-allowed"
      />
    </section>
  );
}
