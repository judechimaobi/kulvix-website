'use client'
import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)

  async function handle(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message: msg })
    })
    if (res.ok) setSent(true)
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      {sent ? (
        <div className="p-6 bg-green-50 rounded">Thanks — we received your message.</div>
      ) : (
        <form onSubmit={handle} className="grid gap-4">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="border p-3 rounded" />
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Message" className="border p-3 rounded" />
          <button className="px-4 py-2 bg-black text-white rounded">Send</button>
        </form>
      )}
    </div>
  )
}
