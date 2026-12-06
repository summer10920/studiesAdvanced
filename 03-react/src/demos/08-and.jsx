export default function AndDemo() {
  const discount = 10;
  const hasTag = true;

  // let discountMsg = '';
  // if (discount > 0) discountMsg = `折扣 ${discount}`;

  /**
   * 0 && 99
   *  && 特性是 前者是False價值則取前者value,否則取後者value
   */

  return (
    <section>
      <h1 className="text-2xl font-bold">台北城市漫遊</h1>
      <p>價格 12800</p>
      <hr />
      {/* <p>{discountMsg}</p> */}
      {/* {discount > 0 ? <p>折扣 {discount}</p> : null} */}
      {discount > 0 && <p>折扣 {discount}</p>}
      {hasTag && <p>本週推薦</p>}
    </section>
  );
}
