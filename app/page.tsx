'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <h1>Room Finder</h1>

      <p>Simple room finder application</p>

      <ul>
        <li>
          <Link href="/rooms">🔍 View Available Rooms</Link>
        </li>
        <li>
          <Link href="/add-room">➕ Add Room (Owner)</Link>
        </li>
        <li>
          <Link href="/login">🔐 Login</Link>
        </li>
      </ul>
    </main>
  )
}
