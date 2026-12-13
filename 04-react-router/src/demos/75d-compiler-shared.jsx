import { useState } from 'react';

// 沒有 'use no memo'，React Compiler 開著。
// analyze 是寫在元件之外的一般函式：編譯器只記住元件裡的值，不會替這個函式本身記憶化，
// 兩個元件各自呼叫一次，結果也不會互相共用。
function analyze(star) {
  console.log('計算中');
  return star >= 4 ? '值得推薦' : '普通';
}

function ReviewBadge({ star }) {
  return <p>評語 {analyze(star)}</p>;
}

function ReviewSummary({ star }) {
  return (
    <p>
      摘要：{star} 顆星，{analyze(star)}
    </p>
  );
}

export default function CompilerSharedDemo() {
  const [star, setStar] = useState(5);

  return (
    <section className="grid max-w-sm gap-3">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className="text-2xl text-amber-500"
            onClick={() => setStar(n)}
          >
            {n <= star ? '★' : '☆'}
          </button>
        ))}
      </div>
      <ReviewBadge star={star} />
      <ReviewSummary star={star} />
    </section>
  );
}
