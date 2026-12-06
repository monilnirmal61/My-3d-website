'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Message = { id: number; name: string; message: string };

export default function Guestbook() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function load() {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('guestbook')
      .select('id, name, message')
      .order('created_at', { ascending: false })
      .limit(20);
    if (error) setError(error.message);
    else setMessages(data ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase || !text.trim()) return;
    const { error } = await supabase.from('guestbook').insert({ name: 'Visitor', message: text.trim() });
    if (error) setError(error.message);
    else {
      setText('');
      setError(null);
      load();
    }
  }

  return (
    <div className="panel">
      <form onSubmit={submit}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Leave a message..." maxLength={200} />
        <button type="submit">Send</button>
      </form>
      {messages.length > 0 && (
        <ul className="messages">
          {messages.map((m) => (
            <li key={m.id}><strong>{m.name}:</strong> {m.message}</li>
          ))}
        </ul>
      )}
      {!supabase && <p className="note">Guestbook is off. Set the Supabase env vars to turn it on.</p>}
      {error && <p className="note">{error}</p>}
    </div>
  );
}
