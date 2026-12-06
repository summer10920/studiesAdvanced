import { useState } from 'react';

export default function CountDemo() {
  console.log('CountDemo render');

  const [count, setCount] = useState(0);

  return (
    <section>
      <p>次數 {count}</p>
      <button
        type="button"
        className="rounded bg-teal-800 px-3 py-1 text-white"
        onClick={() => {
          // console.log('count', count);
          setCount(count + 1);
        }}
      >
        加一
      </button>
      <button
        type="button"
        className="rounded bg-red-800 px-3 py-1 text-white ml-2"
        onClick={() => setCount(0)}
      >
        歸零
      </button>
    </section>
  );
}

// export default function CountDemo() {
//   const [count, setCount] = useState(0);

//   return (
//     <section>
//       <p>次數 {count}</p>
//       <button
//         type="button"
//         className="rounded bg-teal-800 px-3 py-1 text-white"
//         onClick={() => setCount(count + 1)}
//       >
//         加一
//       </button>
//     </section>
//   );
// }
