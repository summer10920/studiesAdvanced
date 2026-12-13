import { useState } from 'react';

export default function ObjectDemo() {
  const [profile, setProfile] = useState({ name: '阿光', city: '台中' });

  const onEdit = (overObj) => {
    setProfile((current) => ({ ...current, ...overObj }));
  };

  return (
    <section className="text-center">
      <div className="flex gap-2 text-white justify-center">
        <button
          type="button"
          className="rounded bg-red-800 px-3 py-1"
          onClick={() => onEdit({ name: '小華' })}
        >
          小華
        </button>
        <button
          type="button"
          className="rounded bg-red-800 px-3 py-1"
          onClick={() => onEdit({ name: '小美' })}
        >
          小美
        </button>
        <button
          type="button"
          className="rounded bg-teal-800 px-3 py-1"
          onClick={() => onEdit({ city: '台北' })}
        >
          台北
        </button>
        <button
          type="button"
          className="rounded bg-teal-800 px-3 py-1"
          onClick={() => onEdit({ city: '花蓮' })}
        >
          花蓮
        </button>
      </div>
      <p>
        {profile.name} 在 {profile.city}
      </p>
    </section>
  );
}
