import Card, { Card1, Card2 } from './12-subComponent';
// function Card({ title }) {
//   return (
//     <article className="rounded border border-stone-200 bg-white p-4">
//       <h2 className="text-lg font-semibold">{title}</h2>
//     </article>
//   );
// }

export default function DownDemo() {
  const title = '台北城市漫遊';

  // const diffCard = ['taipei', 'kaohsiung', 'taichung', 'tainan', 'hualien'];
  const diffCard = [
    { id: 'taipei', label: '台北' },
    { id: 'kaohsiung', label: '高雄' },
    { id: 'taichung', label: '台中' },
    { id: 'tainan', label: '台南' },
    { id: 'hualien', label: '花蓮' },
  ];

  return (
    <section className="grid gap-3">
      <h1>Hello world</h1>
      <Card />
      <Card1 title={title} data={{ count: 3, price: 2000 }} />

      {diffCard.map(({ id, label }) => (
        <Card2 key={id} title={label} />
      ))}
    </section>
  );
}
