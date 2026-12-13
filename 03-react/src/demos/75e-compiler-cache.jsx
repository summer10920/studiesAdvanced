import { useState } from 'react';

// 結果放在元件之外的 Map 裡，所有元件共用同一份；這是手動記憶化，編譯器不會替你做。
const cache = new Map();

function analyze(star) {
  if (cache.has(star)) {
    return cache.get(star);
  }
  console.log('計算中');
  const label = star >= 4 ? '值得推薦' : '普通';
  cache.set(star, label);
  return label;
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

export default function CompilerCacheDemo() {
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
