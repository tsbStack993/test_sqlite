'use client';

import { signIn, signOut } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState<string>('');
  const callbackUrl = params.get('callbackUrl') || '/dashboard';

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = await signIn('credentials', {
      email: form.email,
      password: form.password,
      redirect: false,
      callbackUrl,
    });

    if (res?.error) {
      setMsg(res.error);
    } else {
      router.push(callbackUrl);
    }
  }

  return (
    <main>
      <h1>Login</h1>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
        <label>
          <div>Email</div>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </label>
        <label>
          <div>Password</div>
          <input
            type="password"
            value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </label>
        <button type="submit" style={{ padding: '8px 12px' }}>Login</button>
      </form>

      <form
        onSubmit={async e => {
          e.preventDefault();
          await signOut({ redirect: false });
          setMsg('Logged out.');
        }}
        style={{ marginTop: 12 }}
      >
        <button type="submit" style={{ padding: '6px 10px' }}>Logout</button>
      </form>

      {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
    </main>
  );
}
