import { useState } from 'react';

export default function FieldsDemo() {
  const [form, setForm] = useState({ name: '', price: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  return (
    <section className="grid max-w-sm gap-3">
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="名稱"
        className="rounded border px-2 py-1"
      />
      <input
        name="price"
        value={form.price}
        onChange={(event)=>handleChange(event)}
        placeholder="價格"
        className="rounded border px-2 py-1"
      />
      <p>
        {form.name || '未填'} {form.price}
      </p>
    </section>
  );
}
